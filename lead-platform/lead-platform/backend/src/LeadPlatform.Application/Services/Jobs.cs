using LeadPlatform.Domain;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;

namespace LeadPlatform.Application.Services;

public enum UpsertOutcome { Created, CreatedNeedsReview, Updated, DuplicateSkipped }

/// <summary>Isletme keşfi: sayfalama, normalizasyon, mukerrer kontrolu ve kayit.</summary>
public class DiscoveryService(
    IAppDbContext db, IBusinessDiscoveryProvider provider, UsageTracker usage, LeadPipeline pipeline,
    CampaignService campaigns, IOptions<AppOptions> options, TimeProvider clock, ILogger<DiscoveryService> log)
{
    private readonly AppOptions _o = options.Value;

    public async Task RunAsync(Guid jobId, CancellationToken ct)
    {
        var job = await db.DiscoveryJobs.FirstAsync(j => j.Id == jobId, ct);
        var campaign = await db.Campaigns.AsNoTracking().FirstAsync(c => c.Id == job.CampaignId, ct);
        if (!await StillRunnable(job, ct)) return;

        var city = await db.Cities.AsNoTracking().FirstAsync(c => c.Id == job.CityId, ct);
        var sector = await db.Sectors.AsNoTracking().FirstAsync(s => s.Id == job.SectorId, ct);
        using var scope = log.BeginScope(new Dictionary<string, object?> { ["CampaignId"] = job.CampaignId, ["JobId"] = job.Id, ["Operation"] = "discovery" });

        try
        {
            // Yakin zamanda ayni sehir+sektor sorgulandiysa API'ye tekrar gitme.
            if (job.PagesFetched == 0 && await TryReuseAsync(job, city, sector, ct))
            {
                Complete(job);
                await db.SaveChangesAsync(ct);
                return;
            }

            var keywords = Json.StringList(sector.SearchKeywordsJson);
            var term = $"{(keywords.Count > 0 ? keywords[0] : sector.Name)} {city.Name}";
            var limit = campaign.MaxResultsPerCombination ?? int.MaxValue;
            var maxPages = _o.MaxPagesPerJob;

            while (job.PagesFetched < maxPages && job.ItemsFound < limit)
            {
                if (await usage.GetMonthlyCountAsync(provider.Name, ct) >= _o.MonthlyDiscoveryRequestLimit)
                    throw new ProviderException("QUOTA_EXCEEDED", $"Aylik istek limiti ({_o.MonthlyDiscoveryRequestLimit}) doldu.", false);

                var page = await provider.SearchAsync(new DiscoveryQuery(city.Name, sector.Name, term, job.PageToken, _o.DiscoveryPageSize), ct);
                await usage.AddAsync(provider.Name, Math.Max(1, page.RequestsUsed), ct);

                foreach (var item in page.Items.Take(Math.Max(0, limit - job.ItemsFound)))
                {
                    job.ItemsFound++;
                    var outcome = await UpsertAsync(item, city.Id, sector.Id, job.CampaignId, campaign.AnalysisProfile, ct);
                    if (outcome == UpsertOutcome.Created || outcome == UpsertOutcome.CreatedNeedsReview) job.NewBusinesses++;
                    if (outcome == UpsertOutcome.DuplicateSkipped) job.DuplicatesSkipped++;
                }

                job.PagesFetched++;
                job.PageToken = page.HasMore ? page.NextPageToken : null;
                await db.SaveChangesAsync(ct);

                if (!page.HasMore) break;
                if (!await StillRunnable(job, ct)) return; // durdurulmus/iptal edilmis
            }

            Complete(job);
            await db.SaveChangesAsync(ct);
        }
        catch (OperationCanceledException) { throw; }
        catch (ProviderException ex)
        {
            await FailOrRetryAsync(job, ex.Code, ex.Message, ex.Transient, ct);
        }
        catch (Exception ex)
        {
            log.LogError(ex, "Discovery job beklenmeyen hata verdi");
            await FailOrRetryAsync(job, "UNEXPECTED", "Beklenmeyen hata olustu; ayrintilar loglarda.", true, ct);
        }
        finally
        {
            await campaigns.TryCompleteAsync(job.CampaignId, CancellationToken.None);
        }
    }

    private void Complete(DiscoveryJob job)
    {
        job.Status = JobStatus.Completed;
        job.CompletedAt = clock.GetUtcNow().UtcDateTime;
        job.ErrorCode ??= null;
    }

    /// <summary>Kampanya durmus/iptalse isi uygun duruma getirir. False: calismaya devam edilmemeli.</summary>
    private async Task<bool> StillRunnable(DiscoveryJob job, CancellationToken ct)
    {
        var status = await db.Campaigns.AsNoTracking().Where(c => c.Id == job.CampaignId).Select(c => c.Status).FirstAsync(ct);
        if (status == CampaignStatus.Running) return true;
        job.Status = status == CampaignStatus.Paused ? JobStatus.Pending : JobStatus.Cancelled;
        if (job.Status == JobStatus.Pending) job.AttemptCount = Math.Max(0, job.AttemptCount - 1);
        job.StartedAt = null;
        await db.SaveChangesAsync(ct);
        return false;
    }

    private async Task FailOrRetryAsync(DiscoveryJob job, string code, string message, bool transient, CancellationToken ct)
    {
        job.ErrorCode = code;
        job.ErrorMessage = message;
        if (transient && job.AttemptCount < job.MaxAttempts)
        {
            job.Status = JobStatus.RetryScheduled;
            job.NextAttemptAt = clock.GetUtcNow().UtcDateTime + Backoff.Delay(job.AttemptCount, _o.RetryBaseSeconds);
        }
        else
        {
            job.Status = JobStatus.Failed;
            job.CompletedAt = clock.GetUtcNow().UtcDateTime;
        }
        await db.SaveChangesAsync(ct);
    }

    private async Task<bool> TryReuseAsync(DiscoveryJob job, City city, Sector sector, CancellationToken ct)
    {
        if (_o.DiscoveryCooldownDays <= 0) return false;
        var since = clock.GetUtcNow().UtcDateTime.AddDays(-_o.DiscoveryCooldownDays);
        var recentJob = await db.DiscoveryJobs.AnyAsync(j => j.Id != job.Id && j.CityId == city.Id && j.SectorId == sector.Id &&
            j.Provider == provider.Name && j.Status == JobStatus.Completed && j.ErrorCode == null && j.CompletedAt >= since, ct);
        if (!recentJob) return false;

        var existingIds = await db.Businesses.Where(b => b.CityId == city.Id && b.SectorId == sector.Id && b.IsMock == provider.IsMock && b.Provider == provider.Name)
            .Select(b => b.Id).ToListAsync(ct);
        if (existingIds.Count == 0) return false;
        var linked = await db.CampaignBusinesses.Where(x => x.CampaignId == job.CampaignId).Select(x => x.BusinessId).ToListAsync(ct);
        foreach (var id in existingIds.Except(linked))
            db.CampaignBusinesses.Add(new CampaignBusiness { CampaignId = job.CampaignId, BusinessId = id });
        job.ItemsFound = existingIds.Count;
        job.DuplicatesSkipped = existingIds.Count;
        job.ErrorMessage = "Yakin zamanda sorgulandi; API'ye gidilmedi, mevcut kayitlar kampanyaya baglandi.";
        return true;
    }

    public async Task<UpsertOutcome> UpsertAsync(
        DiscoveredBusiness d, Guid cityId, Guid sectorId, Guid campaignId, AnalysisProfile profile, CancellationToken ct)
    {
        var (kind, url, domain) = TextNormalizer.ClassifyWebsite(d.WebsiteUrl);
        var normName = TextNormalizer.NormalizeName(d.Name);
        var phone = TextNormalizer.NormalizePhone(d.PublicPhone);
        var now = clock.GetUtcNow().UtcDateTime;

        var existing = await db.Businesses.FirstOrDefaultAsync(b => b.Provider == d.Provider && b.ProviderPlaceId == d.ProviderPlaceId, ct);
        if (existing is not null)
        {
            existing.Name = d.Name; existing.NormalizedName = normName; existing.Address = d.Address;
            existing.PublicPhone = d.PublicPhone; existing.NormalizedPhone = phone;
            existing.BusinessProfileUrl = d.BusinessProfileUrl; existing.IsOperational = d.IsOperational;
            existing.SourceRetrievedAt = d.RetrievedAt; existing.UpdatedAt = now;
            if (existing.WebsiteUrl != url)
            {
                existing.WebsiteUrl = url; existing.WebsiteDomain = domain; existing.WebsiteKind = kind;
                existing.WebsiteStatus = kind == WebsiteKind.Own ? WebsiteStatus.Pending : WebsiteStatus.Unverified;
                existing.ReviewStatus = ReviewStatus.NeedsReview;
            }
            await LinkCampaign(campaignId, existing.Id, ct);
            await db.SaveChangesAsync(ct);
            await EnsureAnalysisJobAsync(existing, campaignId, profile, ct);
            return UpsertOutcome.Updated;
        }

        var firstToken = normName.Split(' ', StringSplitOptions.RemoveEmptyEntries).FirstOrDefault() ?? "";
        var ownDomain = kind == WebsiteKind.Own ? domain : null;
        var candidates = await db.Businesses.AsNoTracking().Where(b =>
            (phone != null && b.NormalizedPhone == phone) ||
            (ownDomain != null && b.WebsiteDomain == ownDomain) ||
            (b.CityId == cityId && firstToken != "" && b.NormalizedName.StartsWith(firstToken))).ToListAsync(ct);
        var match = DuplicateDetector.Evaluate(
            new NormalizedCandidate(normName, phone, ownDomain, TextNormalizer.NormalizeName(d.Address)), candidates);

        if (match?.Decision == DuplicateDecision.SameBusiness)
        {
            await LinkCampaign(campaignId, match.Existing.Id, ct);
            await db.SaveChangesAsync(ct);
            return UpsertOutcome.DuplicateSkipped;
        }

        var b = new Business
        {
            Provider = d.Provider, ProviderPlaceId = d.ProviderPlaceId, Name = d.Name, NormalizedName = normName,
            SectorId = sectorId, CityId = cityId, Address = d.Address, PublicPhone = d.PublicPhone, NormalizedPhone = phone,
            WebsiteUrl = url, WebsiteDomain = domain, WebsiteKind = kind, BusinessProfileUrl = d.BusinessProfileUrl,
            WebsiteStatus = kind == WebsiteKind.Own ? WebsiteStatus.Pending : WebsiteStatus.Unverified,
            SourceRetrievedAt = d.RetrievedAt, IsMock = d.IsMock, IsOperational = d.IsOperational, UpdatedAt = now
        };
        db.Businesses.Add(b);
        if (phone != null)
            db.BusinessContacts.Add(new BusinessContact
            {
                BusinessId = b.Id, Channel = ContactChannel.Phone, Value = d.PublicPhone!, SourceUrl = d.BusinessProfileUrl,
                RetrievedAt = d.RetrievedAt, VerificationStatus = "FromProvider"
            });
        if (match is not null) // belirsiz eslesme -> otomatik birlestirme yok, inceleme kuyrugu
        {
            db.DuplicateCandidates.Add(new DuplicateCandidate
            {
                BusinessId = b.Id, OtherBusinessId = match.Existing.Id, Reason = match.Reason, Similarity = Math.Round(match.Similarity, 3)
            });
            b.ConflictFlags++;
            var other = await db.Businesses.FirstAsync(x => x.Id == match.Existing.Id, ct);
            other.ConflictFlags++;
        }
        await LinkCampaign(campaignId, b.Id, ct);
        await db.SaveChangesAsync(ct);

        if (kind == WebsiteKind.Own) await EnsureAnalysisJobAsync(b, campaignId, profile, ct);
        else await pipeline.RefreshAsync(b.Id, ct);
        return match is null ? UpsertOutcome.Created : UpsertOutcome.CreatedNeedsReview;
    }

    private async Task LinkCampaign(Guid campaignId, Guid businessId, CancellationToken ct)
    {
        var tracked = db.CampaignBusinesses.Local.Any(x => x.CampaignId == campaignId && x.BusinessId == businessId);
        if (tracked || await db.CampaignBusinesses.AnyAsync(x => x.CampaignId == campaignId && x.BusinessId == businessId, ct)) return;
        db.CampaignBusinesses.Add(new CampaignBusiness { CampaignId = campaignId, BusinessId = businessId });
    }

    /// <summary>Ayni isletme ayni kampanyada tekrar analiz edilmez; zaten analiz edilmis isletme icin is acilmaz.</summary>
    private async Task EnsureAnalysisJobAsync(Business b, Guid campaignId, AnalysisProfile profile, CancellationToken ct)
    {
        if (b.WebsiteKind != WebsiteKind.Own || b.WebsiteStatus != WebsiteStatus.Pending) return;
        if (await db.AnalysisJobs.AnyAsync(j => j.BusinessId == b.Id &&
                (j.CampaignId == campaignId || j.Status == JobStatus.Pending || j.Status == JobStatus.Running || j.Status == JobStatus.RetryScheduled), ct)) return;
        db.AnalysisJobs.Add(new AnalysisJob { BusinessId = b.Id, CampaignId = campaignId, Profile = profile });
        await db.SaveChangesAsync(ct);
    }
}

public static class Backoff
{
    private static readonly Random Rng = new();
    public static TimeSpan Delay(int attempt, int baseSeconds)
    {
        var exp = baseSeconds * Math.Pow(2, Math.Max(0, attempt - 1));
        var jitter = Rng.NextDouble() * 0.25 * exp;
        return TimeSpan.FromSeconds(Math.Min(exp + jitter, 3600));
    }
}

/// <summary>Web sitesi analiz isini yurutur ve sonucu nihai duruma cevirir.</summary>
public class AnalysisService(
    IAppDbContext db, IWebsiteAnalyzer analyzer, LeadPipeline pipeline, CampaignService campaigns,
    IOptions<AppOptions> options, TimeProvider clock, ILogger<AnalysisService> log)
{
    private readonly AppOptions _o = options.Value;

    public async Task RunAsync(Guid jobId, CancellationToken ct)
    {
        var job = await db.AnalysisJobs.FirstAsync(j => j.Id == jobId, ct);
        try
        {
            if (job.CampaignId is { } cid)
            {
                var st = await db.Campaigns.AsNoTracking().Where(c => c.Id == cid).Select(c => c.Status).FirstAsync(ct);
                if (st != CampaignStatus.Running)
                {
                    job.Status = st == CampaignStatus.Paused ? JobStatus.Pending : JobStatus.Cancelled;
                    if (job.Status == JobStatus.Pending) job.AttemptCount = Math.Max(0, job.AttemptCount - 1);
                    job.StartedAt = null;
                    await db.SaveChangesAsync(ct);
                    return;
                }
            }

            var b = await db.Businesses.FirstAsync(x => x.Id == job.BusinessId, ct);
            if (b.WebsiteKind != WebsiteKind.Own || string.IsNullOrWhiteSpace(b.WebsiteUrl))
            {
                job.Status = JobStatus.Completed; job.CompletedAt = clock.GetUtcNow().UtcDateTime;
                job.ErrorMessage = "Analiz edilecek kendi web sitesi yok.";
                await db.SaveChangesAsync(ct);
                return;
            }

            if (!Uri.TryCreate(b.WebsiteUrl, UriKind.Absolute, out var uri) || (uri.Scheme != "http" && uri.Scheme != "https"))
            {
                await SaveResultAsync(job, b, Failure("invalid_url", "Gecersiz URL"), ct);
                return;
            }

            WebsiteAnalysisResult result;
            try
            {
                result = await analyzer.AnalyzeAsync(new WebsiteAnalysisRequest(b.Id, b.WebsiteUrl!, job.Profile), ct);
            }
            catch (OperationCanceledException) { throw; }
            catch (Exception ex)
            {
                log.LogWarning(ex, "Analiz iscisi hatasi, is={JobId}", job.Id);
                job.ErrorCode = "WORKER_ERROR"; job.ErrorMessage = "Analiz iscisine ulasilamadi.";
                if (job.AttemptCount < job.MaxAttempts)
                {
                    job.Status = JobStatus.RetryScheduled;
                    job.NextAttemptAt = clock.GetUtcNow().UtcDateTime + Backoff.Delay(job.AttemptCount, _o.RetryBaseSeconds);
                    await db.SaveChangesAsync(ct);
                    return;
                }
                // Tum denemeler tukendi: sonuc belirsiz, "yok" denmez.
                await SaveResultAsync(job, b, Failure("worker_error", "Analiz iscisi yanit vermedi"), ct, failedJob: true);
                return;
            }

            await SaveResultAsync(job, b, result, ct);
        }
        finally
        {
            if (job.CampaignId is { } c) await campaigns.TryCompleteAsync(c, CancellationToken.None);
        }
    }

    private static WebsiteAnalysisResult Failure(string kind, string warning) =>
        new("Unverified", null, null, null, null, null, null, null, null, "NotChecked", kind, "Low",
            new[] { warning }, new Dictionary<string, object?>(), "backend", false, DateTime.UtcNow);

    private async Task SaveResultAsync(AnalysisJob job, Business b, WebsiteAnalysisResult r, CancellationToken ct, bool failedJob = false)
    {
        var now = clock.GetUtcNow().UtcDateTime;
        var previous = await db.WebsiteAnalyses.AsNoTracking().Where(a => a.BusinessId == b.Id)
            .OrderByDescending(a => a.CheckedAt).Take(10).ToListAsync(ct);
        var decision = WebsiteStatusPolicy.Decide(r, previous, _o.NotFoundMinConfirmations, TimeSpan.FromMinutes(_o.NotFoundMinGapMinutes), now);

        db.WebsiteAnalyses.Add(new WebsiteAnalysis
        {
            BusinessId = b.Id, Status = decision.Status, FinalUrl = r.FinalUrl, HttpStatusCode = r.HttpStatusCode,
            PageTitle = r.Title, MetaDescription = r.MetaDescription, HasContactPage = r.HasContactPage,
            HasServicesPage = r.HasServicesPage, HasAboutPage = r.HasAboutPage, HasBookingFlow = r.HasBookingFlow,
            MobileViewportStatus = r.MobileViewportCheck, FailureKind = r.FailureKind, Confidence = decision.Confidence,
            WarningsJson = Json.Serialize(decision.Warnings), EvidenceJson = Json.Serialize(r.Evidence),
            CheckedAt = now, AnalyzerVersion = r.AnalyzerVersion, IsMock = r.IsMock || b.IsMock
        });
        b.WebsiteStatus = decision.Status;
        b.LastVerifiedAt = now;
        b.ReviewStatus = decision.Status is WebsiteStatus.Active or WebsiteStatus.NotFound ? ReviewStatus.Reviewed : ReviewStatus.NeedsReview;
        b.UpdatedAt = now;

        job.Status = failedJob ? JobStatus.Failed : JobStatus.Completed;
        job.CompletedAt = now;
        if (!failedJob) { job.ErrorCode = null; job.ErrorMessage = null; }
        await db.SaveChangesAsync(ct);
        await pipeline.RefreshAsync(b.Id, ct);
    }
}

/// <summary>DB tabanli is kuyrugu: sahiplenme, bayat is kurtarma.</summary>
public class JobQueue(IAppDbContext db, TimeProvider clock, IOptions<AppOptions> options)
{
    private readonly AppOptions _o = options.Value;

    public async Task<Guid?> ClaimDiscoveryAsync(CancellationToken ct)
    {
        var now = clock.GetUtcNow().UtcDateTime;
        var id = await db.DiscoveryJobs
            .Where(j => (j.Status == JobStatus.Pending || (j.Status == JobStatus.RetryScheduled && j.NextAttemptAt <= now)) &&
                        db.Campaigns.Any(c => c.Id == j.CampaignId && c.Status == CampaignStatus.Running))
            .OrderBy(j => j.CreatedAt).Select(j => (Guid?)j.Id).FirstOrDefaultAsync(ct);
        if (id is null) return null;
        var rows = await db.DiscoveryJobs
            .Where(j => j.Id == id && (j.Status == JobStatus.Pending || j.Status == JobStatus.RetryScheduled))
            .ExecuteUpdateAsync(s => s.SetProperty(j => j.Status, JobStatus.Running)
                .SetProperty(j => j.StartedAt, now).SetProperty(j => j.AttemptCount, j => j.AttemptCount + 1), ct);
        return rows == 1 ? id : null;
    }

    public async Task<Guid?> ClaimAnalysisAsync(CancellationToken ct)
    {
        var now = clock.GetUtcNow().UtcDateTime;
        var id = await db.AnalysisJobs
            .Where(j => (j.Status == JobStatus.Pending || (j.Status == JobStatus.RetryScheduled && j.NextAttemptAt <= now)) &&
                        (j.CampaignId == null || db.Campaigns.Any(c => c.Id == j.CampaignId && c.Status == CampaignStatus.Running)))
            .OrderBy(j => j.CreatedAt).Select(j => (Guid?)j.Id).FirstOrDefaultAsync(ct);
        if (id is null) return null;
        var rows = await db.AnalysisJobs
            .Where(j => j.Id == id && (j.Status == JobStatus.Pending || j.Status == JobStatus.RetryScheduled))
            .ExecuteUpdateAsync(s => s.SetProperty(j => j.Status, JobStatus.Running)
                .SetProperty(j => j.StartedAt, now).SetProperty(j => j.AttemptCount, j => j.AttemptCount + 1), ct);
        return rows == 1 ? id : null;
    }

    /// <summary>Worker kapanirsa Running'de kalan isler kaybolmaz: yeniden siraya alinir veya basarisiz isaretlenir.</summary>
    public async Task<int> RecoverStaleAsync(bool all, CancellationToken ct)
    {
        var cutoff = clock.GetUtcNow().UtcDateTime.AddMinutes(-_o.StaleJobMinutes);
        var n = 0;
        n += await db.DiscoveryJobs.Where(j => j.Status == JobStatus.Running && (all || j.StartedAt < cutoff) && j.AttemptCount < j.MaxAttempts)
            .ExecuteUpdateAsync(s => s.SetProperty(j => j.Status, JobStatus.Pending), ct);
        n += await db.DiscoveryJobs.Where(j => j.Status == JobStatus.Running && (all || j.StartedAt < cutoff) && j.AttemptCount >= j.MaxAttempts)
            .ExecuteUpdateAsync(s => s.SetProperty(j => j.Status, JobStatus.Failed).SetProperty(j => j.ErrorCode, "STALE"), ct);
        n += await db.AnalysisJobs.Where(j => j.Status == JobStatus.Running && (all || j.StartedAt < cutoff) && j.AttemptCount < j.MaxAttempts)
            .ExecuteUpdateAsync(s => s.SetProperty(j => j.Status, JobStatus.Pending), ct);
        n += await db.AnalysisJobs.Where(j => j.Status == JobStatus.Running && (all || j.StartedAt < cutoff) && j.AttemptCount >= j.MaxAttempts)
            .ExecuteUpdateAsync(s => s.SetProperty(j => j.Status, JobStatus.Failed).SetProperty(j => j.ErrorCode, "STALE"), ct);
        return n;
    }

    /// <summary>Basarisiz isi elle yeniden siraya alir.</summary>
    public async Task RetryFailedAsync(string type, Guid jobId, CancellationToken ct)
    {
        var rows = type == "discovery"
            ? await db.DiscoveryJobs.Where(j => j.Id == jobId && j.Status == JobStatus.Failed)
                .ExecuteUpdateAsync(s => s.SetProperty(j => j.Status, JobStatus.Pending).SetProperty(j => j.AttemptCount, 0)
                    .SetProperty(j => j.ErrorCode, (string?)null).SetProperty(j => j.ErrorMessage, (string?)null), ct)
            : await db.AnalysisJobs.Where(j => j.Id == jobId && j.Status == JobStatus.Failed)
                .ExecuteUpdateAsync(s => s.SetProperty(j => j.Status, JobStatus.Pending).SetProperty(j => j.AttemptCount, 0)
                    .SetProperty(j => j.ErrorCode, (string?)null).SetProperty(j => j.ErrorMessage, (string?)null), ct);
        if (rows == 0) throw new AppException("INVALID_STATE", "Yalnizca basarisiz isler yeniden denenebilir.", 409);
    }
}
