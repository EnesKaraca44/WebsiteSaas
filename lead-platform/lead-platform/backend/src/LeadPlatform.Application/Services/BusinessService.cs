using LeadPlatform.Domain;
using Microsoft.EntityFrameworkCore;

namespace LeadPlatform.Application.Services;

public record BusinessFilter(
    Guid? CityId = null, Guid? SectorId = null, WebsiteStatus? WebsiteStatus = null, int? ScoreMin = null, int? ScoreMax = null,
    Guid? CampaignId = null, string? ContactAvailability = null, ReviewStatus? ReviewStatus = null, string? DataSource = null,
    string? Search = null, int Page = 1, int PageSize = 25, string? Sort = null);

public record BusinessListItem(
    Guid Id, string Name, string? CityName, string? SectorName, WebsiteStatus WebsiteStatus, WebsiteKind WebsiteKind,
    string? WebsiteUrl, int? Score, string ContactAvailability, string? MatchedTemplate, DateTime? LastAnalysis,
    ReviewStatus ReviewStatus, bool IsMock, int ConflictFlags, string Provider, DateTime SourceRetrievedAt);

public record AnalysisDto(
    Guid Id, WebsiteStatus Status, string? FinalUrl, int? HttpStatusCode, string? PageTitle, string? MetaDescription,
    bool? HasContactPage, bool? HasServicesPage, bool? HasAboutPage, bool? HasBookingFlow, string MobileViewportStatus,
    string? FailureKind, string Confidence, List<string> Warnings, Dictionary<string, object?> Evidence,
    DateTime CheckedAt, string AnalyzerVersion, bool IsMock, bool IsManual);

public record ContactDto(Guid Id, ContactChannel Channel, string Value, bool IsPublicBusinessContact, string VerificationStatus, string? SourceUrl, DateTime RetrievedAt);
public record ScoreItemDto(string RuleCode, int Points, string Explanation);
public record ScoreDto(int TotalScore, string ScoreVersion, List<ScoreItemDto> Items, bool SendingBlocked, DateTime EvaluatedAt);
public record TemplateMatchDto(Guid Id, Guid? TemplateId, string? TemplateName, string? DemoUrl, double MatchScore, string MatchReason, TemplateMatchStatus Status);
public record DuplicateDto(Guid Id, Guid OtherBusinessId, string OtherName, string Reason, double Similarity, DuplicateStatus Status);
public record ConsentDto(Guid Id, ContactChannel Channel, ConsentStatus ConsentStatus, string? ConsentSource, string? EvidenceReference, LegalReviewStatus LegalBasisReviewStatus, string? IysStatus, DateTime? CapturedAt);
public record HistoryDto(DateTime At, string Action, string? UserId, string? Result);
public record DraftSummaryDto(Guid Id, ContactChannel Channel, MessageStatus Status, DateTime UpdatedAt);

public record BusinessDetail(
    BusinessListItem Summary, string? Address, string? PublicPhone, string? BusinessProfileUrl, DateTime? LastVerifiedAt,
    DigitalState DigitalState, List<string> ImprovementSignals, bool IsOperational, bool IsSuppressed,
    List<AnalysisDto> Analyses, List<ContactDto> Contacts, ScoreDto? Score, List<TemplateMatchDto> TemplateMatches,
    List<DuplicateDto> Duplicates, List<ConsentDto> Consents, List<DraftSummaryDto> Drafts, List<HistoryDto> History);

public record PatchBusinessRequest(ReviewStatus? ReviewStatus, Guid? SectorId);
public record ConfirmNoWebsiteRequest(string Note);
public record SuppressRequest(string Reason, ContactChannel? Channel);
public record ConsentRequest(
    ContactChannel Channel, ConsentStatus ConsentStatus, string? ConsentSource, string? EvidenceReference,
    LegalReviewStatus LegalBasisReviewStatus, string? IysStatus);
public record TemplateSelectRequest(Guid? TemplateId);
public record DuplicateResolveRequest(bool Merge);

public class BusinessService(IAppDbContext db, AuditLogger audit, LeadPipeline pipeline, TimeProvider clock, ICurrentUser user)
{
    public async Task<PagedResult<BusinessListItem>> ListAsync(BusinessFilter f, CancellationToken ct)
    {
        var page = Math.Max(1, f.Page);
        var size = Math.Clamp(f.PageSize, 1, 200);
        var q = db.Businesses.AsNoTracking().Where(b => b.MergedIntoBusinessId == null);

        if (f.CityId.HasValue) q = q.Where(b => b.CityId == f.CityId);
        if (f.SectorId.HasValue) q = q.Where(b => b.SectorId == f.SectorId);
        if (f.WebsiteStatus.HasValue) q = q.Where(b => b.WebsiteStatus == f.WebsiteStatus);
        if (f.ScoreMin.HasValue) q = q.Where(b => b.CurrentScore >= f.ScoreMin);
        if (f.ScoreMax.HasValue) q = q.Where(b => b.CurrentScore <= f.ScoreMax);
        if (f.ReviewStatus.HasValue) q = q.Where(b => b.ReviewStatus == f.ReviewStatus);
        if (f.CampaignId.HasValue) q = q.Where(b => db.CampaignBusinesses.Any(c => c.CampaignId == f.CampaignId && c.BusinessId == b.Id));
        if (!string.IsNullOrWhiteSpace(f.Search))
        {
            var s = TextNormalizer.NormalizeName(f.Search);
            q = q.Where(b => b.NormalizedName.Contains(s));
        }
        q = f.ContactAvailability?.ToLowerInvariant() switch
        {
            "available" => q.Where(b => b.PublicPhone != null || db.BusinessContacts.Any(c => c.BusinessId == b.Id)),
            "none" => q.Where(b => b.PublicPhone == null && !db.BusinessContacts.Any(c => c.BusinessId == b.Id)),
            _ => q
        };
        q = f.DataSource?.ToLowerInvariant() switch
        {
            "real" => q.Where(b => !b.IsMock),
            "mock" => q.Where(b => b.IsMock),
            _ => q
        };

        var total = await q.CountAsync(ct);
        var sort = (f.Sort ?? "-createdAt").Trim();
        var desc = sort.StartsWith('-');
        q = sort.TrimStart('-').ToLowerInvariant() switch
        {
            "name" => desc ? q.OrderByDescending(b => b.NormalizedName) : q.OrderBy(b => b.NormalizedName),
            "score" => desc ? q.OrderByDescending(b => b.CurrentScore) : q.OrderBy(b => b.CurrentScore),
            "lastanalysis" => desc ? q.OrderByDescending(b => b.LastVerifiedAt) : q.OrderBy(b => b.LastVerifiedAt),
            "websitestatus" => desc ? q.OrderByDescending(b => b.WebsiteStatus) : q.OrderBy(b => b.WebsiteStatus),
            _ => desc ? q.OrderByDescending(b => b.CreatedAt) : q.OrderBy(b => b.CreatedAt)
        };

        var items = await q.Skip((page - 1) * size).Take(size).Select(b => new BusinessListItem(
            b.Id, b.Name, b.City!.Name, b.Sector!.Name, b.WebsiteStatus, b.WebsiteKind, b.WebsiteUrl, b.CurrentScore,
            (b.PublicPhone != null || db.BusinessContacts.Any(c => c.BusinessId == b.Id)) ? "Available" : "None",
            db.TemplateMatches.Where(m => m.BusinessId == b.Id && m.TemplateId != null && m.Status != TemplateMatchStatus.Rejected)
                .OrderBy(m => m.Status == TemplateMatchStatus.Accepted ? 0 : 1).ThenByDescending(m => m.MatchScore)
                .Select(m => m.Template!.Name).FirstOrDefault(),
            b.LastVerifiedAt, b.ReviewStatus, b.IsMock, b.ConflictFlags, b.Provider, b.SourceRetrievedAt)).ToListAsync(ct);
        return new(items, page, size, total);
    }

    public async Task<BusinessDetail> GetAsync(Guid id, CancellationToken ct)
    {
        var b = await db.Businesses.AsNoTracking().Include(x => x.City).Include(x => x.Sector).FirstOrDefaultAsync(x => x.Id == id, ct)
                ?? throw new NotFoundException("Isletme", id);
        var analyses = await db.WebsiteAnalyses.AsNoTracking().Where(a => a.BusinessId == id).OrderByDescending(a => a.CheckedAt).Take(10).ToListAsync(ct);
        var contacts = await db.BusinessContacts.AsNoTracking().Where(c => c.BusinessId == id).ToListAsync(ct);
        var score = await db.LeadScores.AsNoTracking().Where(s => s.BusinessId == id).OrderByDescending(s => s.EvaluatedAt).FirstOrDefaultAsync(ct);
        var matches = await db.TemplateMatches.AsNoTracking().Include(m => m.Template).Where(m => m.BusinessId == id).OrderByDescending(m => m.MatchScore).ToListAsync(ct);
        var dups = await db.DuplicateCandidates.AsNoTracking().Where(d => d.BusinessId == id || d.OtherBusinessId == id).ToListAsync(ct);
        var otherIds = dups.Select(d => d.BusinessId == id ? d.OtherBusinessId : d.BusinessId).ToList();
        var otherNames = await db.Businesses.AsNoTracking().Where(x => otherIds.Contains(x.Id)).ToDictionaryAsync(x => x.Id, x => x.Name, ct);
        var consents = await db.ConsentRecords.AsNoTracking().Where(c => c.BusinessId == id).ToListAsync(ct);
        var drafts = await db.MessageDrafts.AsNoTracking().Where(d => d.BusinessId == id).OrderByDescending(d => d.UpdatedAt).ToListAsync(ct);
        var idStr = id.ToString();
        var history = await db.AuditLogs.AsNoTracking().Where(a => a.EntityId == idStr).OrderByDescending(a => a.CreatedAt).Take(50).ToListAsync(ct);
        var suppressed = await db.SuppressionList.AnyAsync(s => s.BusinessId == id, ct);

        var latest = analyses.FirstOrDefault();
        var list = new BusinessListItem(b.Id, b.Name, b.City?.Name, b.Sector?.Name, b.WebsiteStatus, b.WebsiteKind, b.WebsiteUrl, b.CurrentScore,
            (b.PublicPhone != null || contacts.Count > 0) ? "Available" : "None",
            matches.Where(m => m.Status != TemplateMatchStatus.Rejected && m.Template != null).Select(m => m.Template!.Name).FirstOrDefault(),
            b.LastVerifiedAt, b.ReviewStatus, b.IsMock, b.ConflictFlags, b.Provider, b.SourceRetrievedAt);

        return new(list, b.Address, b.PublicPhone, b.BusinessProfileUrl, b.LastVerifiedAt,
            DigitalStateResolver.Resolve(b, latest), DigitalStateResolver.ImprovementSignals(latest), b.IsOperational, suppressed,
            analyses.Select(ToDto).ToList(),
            contacts.Select(c => new ContactDto(c.Id, c.Channel, c.Value, c.IsPublicBusinessContact, c.VerificationStatus, c.SourceUrl, c.RetrievedAt)).ToList(),
            score is null ? null : new ScoreDto(score.TotalScore, score.ScoreVersion,
                Json.Parse(score.ExplanationJson, new List<ScoreItemDto>()), score.SendingBlocked, score.EvaluatedAt),
            matches.Select(m => new TemplateMatchDto(m.Id, m.TemplateId, m.Template?.Name, m.Template?.DemoUrl, m.MatchScore, m.MatchReason, m.Status)).ToList(),
            dups.Select(d => new DuplicateDto(d.Id, d.BusinessId == id ? d.OtherBusinessId : d.BusinessId,
                otherNames.GetValueOrDefault(d.BusinessId == id ? d.OtherBusinessId : d.BusinessId, "?"), d.Reason, d.Similarity, d.Status)).ToList(),
            consents.Select(c => new ConsentDto(c.Id, c.Channel, c.ConsentStatus, c.ConsentSource, c.EvidenceReference, c.LegalBasisReviewStatus, c.IysStatus, c.CapturedAt)).ToList(),
            drafts.Select(d => new DraftSummaryDto(d.Id, d.Channel, d.Status, d.UpdatedAt)).ToList(),
            history.Select(h => new HistoryDto(h.CreatedAt, h.Action, h.UserId, h.Result)).ToList());
    }

    public static AnalysisDto ToDto(WebsiteAnalysis a) => new(
        a.Id, a.Status, a.FinalUrl, a.HttpStatusCode, a.PageTitle, a.MetaDescription, a.HasContactPage, a.HasServicesPage,
        a.HasAboutPage, a.HasBookingFlow, a.MobileViewportStatus, a.FailureKind, a.Confidence,
        Json.StringList(a.WarningsJson), Json.Parse(a.EvidenceJson, new Dictionary<string, object?>()),
        a.CheckedAt, a.AnalyzerVersion, a.IsMock, a.IsManual);

    public async Task<PagedResult<AnalysisListItem>> ListAnalysesAsync(WebsiteStatus? status, int page, int pageSize, CancellationToken ct)
    {
        page = Math.Max(1, page); pageSize = Math.Clamp(pageSize, 1, 200);
        var q = db.WebsiteAnalyses.AsNoTracking().AsQueryable();
        if (status.HasValue) q = q.Where(a => a.Status == status);
        var total = await q.CountAsync(ct);
        var items = await q.OrderByDescending(a => a.CheckedAt).Skip((page - 1) * pageSize).Take(pageSize)
            .Select(a => new AnalysisListItem(a.Id, a.BusinessId, db.Businesses.Where(b => b.Id == a.BusinessId).Select(b => b.Name).FirstOrDefault() ?? "?",
                a.Status, a.FailureKind, a.Confidence, a.HttpStatusCode, a.MobileViewportStatus, a.CheckedAt, a.IsMock, a.IsManual)).ToListAsync(ct);
        return new(items, page, pageSize, total);
    }

    public async Task PatchAsync(Guid id, PatchBusinessRequest r, CancellationToken ct)
    {
        var b = await db.Businesses.FirstOrDefaultAsync(x => x.Id == id, ct) ?? throw new NotFoundException("Isletme", id);
        if (r.ReviewStatus.HasValue) b.ReviewStatus = r.ReviewStatus.Value;
        if (r.SectorId.HasValue)
        {
            if (!await db.Sectors.AnyAsync(s => s.Id == r.SectorId, ct)) throw new ValidationFailedException("sectorId", "Sektor bulunamadi.");
            b.SectorId = r.SectorId;
        }
        b.UpdatedAt = clock.GetUtcNow().UtcDateTime;
        audit.Add("business.patch", nameof(Business), id, metadata: new { r.ReviewStatus, r.SectorId });
        await db.SaveChangesAsync(ct);
        if (r.SectorId.HasValue) await pipeline.RefreshAsync(id, ct);
    }

    /// <summary>Elle yeniden analiz: yeni is acilir (kampanyadan bagimsiz).</summary>
    public async Task ReanalyzeAsync(Guid id, CancellationToken ct)
    {
        var b = await db.Businesses.FirstOrDefaultAsync(x => x.Id == id, ct) ?? throw new NotFoundException("Isletme", id);
        if (b.WebsiteKind != WebsiteKind.Own || string.IsNullOrWhiteSpace(b.WebsiteUrl))
            throw new AppException("NO_WEBSITE_URL", "Analiz edilecek kendi web sitesi adresi yok.", 409);
        if (await db.AnalysisJobs.AnyAsync(j => j.BusinessId == id && (j.Status == JobStatus.Pending || j.Status == JobStatus.Running || j.Status == JobStatus.RetryScheduled), ct))
            throw new AppException("ALREADY_QUEUED", "Bu isletme icin bekleyen bir analiz zaten var.", 409);
        db.AnalysisJobs.Add(new AnalysisJob { BusinessId = id, Profile = AnalysisProfile.Standard, IsManual = true });
        audit.Add("business.reanalyze", nameof(Business), id);
        await db.SaveChangesAsync(ct);
    }

    /// <summary>Alternatif kaynakla (elle) dogrulama: yalnizca insan, kanit notuyla "web sitesi yok" diyebilir.</summary>
    public async Task ConfirmNoWebsiteAsync(Guid id, ConfirmNoWebsiteRequest r, CancellationToken ct)
    {
        if (string.IsNullOrWhiteSpace(r.Note) || r.Note.Trim().Length < 5)
            throw new ValidationFailedException("note", "Dogrulama kaynagini/kanitini en az 5 karakterle yazin.");
        var b = await db.Businesses.FirstOrDefaultAsync(x => x.Id == id, ct) ?? throw new NotFoundException("Isletme", id);
        if (b.WebsiteStatus == WebsiteStatus.Active)
            throw new AppException("WEBSITE_ACTIVE", "Aktif bir web sitesi gozlenmis; 'site yok' olarak isaretlenemez.", 409);
        var now = clock.GetUtcNow().UtcDateTime;
        db.WebsiteAnalyses.Add(new WebsiteAnalysis
        {
            BusinessId = id, Status = WebsiteStatus.NotFound, Confidence = "High", IsManual = true, CheckedAt = now,
            AnalyzerVersion = "manual", IsMock = b.IsMock, FailureKind = "manual_confirmation",
            EvidenceJson = Json.Serialize(new Dictionary<string, object?> { ["method"] = "manual", ["note"] = r.Note.Trim(), ["by"] = user.UserId }),
            WarningsJson = "[]"
        });
        b.WebsiteStatus = WebsiteStatus.NotFound; b.ReviewStatus = ReviewStatus.Reviewed; b.LastVerifiedAt = now; b.UpdatedAt = now;
        audit.Add("business.confirm_no_website", nameof(Business), id, metadata: new { note = r.Note.Trim() });
        await db.SaveChangesAsync(ct);
        await pipeline.RefreshAsync(id, ct);
    }

    public async Task SuppressAsync(Guid id, SuppressRequest r, CancellationToken ct)
    {
        if (string.IsNullOrWhiteSpace(r.Reason)) throw new ValidationFailedException("reason", "Neden zorunlu.");
        if (!await db.Businesses.AnyAsync(b => b.Id == id, ct)) throw new NotFoundException("Isletme", id);
        db.SuppressionList.Add(new SuppressionEntry { BusinessId = id, Channel = r.Channel, Reason = r.Reason.Trim(), CreatedBy = user.UserId ?? "system" });
        // Bekleyen taslaklar iptal edilir/engellenir.
        var drafts = await db.MessageDrafts.Where(d => d.BusinessId == id &&
            d.Status != MessageStatus.Sent && d.Status != MessageStatus.Cancelled && d.Status != MessageStatus.Suppressed).ToListAsync(ct);
        foreach (var d in drafts)
            if (r.Channel == null || r.Channel == d.Channel) { d.Status = MessageStatus.Suppressed; d.UpdatedAt = clock.GetUtcNow().UtcDateTime; }
        audit.Add("business.suppress", nameof(Business), id, metadata: new { r.Reason, r.Channel });
        await db.SaveChangesAsync(ct);
        await pipeline.RefreshAsync(id, ct);
    }

    public async Task<List<SuppressionDto>> ListSuppressionAsync(CancellationToken ct) =>
        await db.SuppressionList.AsNoTracking().OrderByDescending(s => s.CreatedAt)
            .Select(s => new SuppressionDto(s.Id, s.BusinessId, db.Businesses.Where(b => b.Id == s.BusinessId).Select(b => b.Name).FirstOrDefault() ?? "?",
                s.Channel, s.Reason, s.CreatedBy, s.CreatedAt)).ToListAsync(ct);

    public async Task SetConsentAsync(Guid id, ConsentRequest r, CancellationToken ct)
    {
        if (!await db.Businesses.AnyAsync(b => b.Id == id, ct)) throw new NotFoundException("Isletme", id);
        if (r.ConsentStatus == ConsentStatus.Granted && string.IsNullOrWhiteSpace(r.ConsentSource))
            throw new ValidationFailedException("consentSource", "Izin kaynagi zorunlu.");
        var now = clock.GetUtcNow().UtcDateTime;
        db.ConsentRecords.Add(new ConsentRecord
        {
            BusinessId = id, Channel = r.Channel, ConsentStatus = r.ConsentStatus, ConsentSource = r.ConsentSource,
            EvidenceReference = r.EvidenceReference, LegalBasisReviewStatus = r.LegalBasisReviewStatus, IysStatus = r.IysStatus,
            CapturedAt = now, ReviewedAt = r.LegalBasisReviewStatus == LegalReviewStatus.NotReviewed ? null : now
        });
        // Iletisim istememe: kalici suppression.
        if (r.ConsentStatus is ConsentStatus.Denied or ConsentStatus.Revoked)
            db.SuppressionList.Add(new SuppressionEntry { BusinessId = id, Channel = r.Channel, Reason = $"Iletisim izni {r.ConsentStatus}", CreatedBy = user.UserId ?? "system" });
        audit.Add("consent.record", nameof(Business), id, metadata: new { r.Channel, r.ConsentStatus, r.LegalBasisReviewStatus });
        await db.SaveChangesAsync(ct);
        await pipeline.RefreshAsync(id, ct);
    }

    public async Task SelectTemplateAsync(Guid businessId, TemplateSelectRequest r, CancellationToken ct)
    {
        var b = await db.Businesses.FirstOrDefaultAsync(x => x.Id == businessId, ct) ?? throw new NotFoundException("Isletme", businessId);
        if (r.TemplateId is null) { await pipeline.RefreshAsync(businessId, ct); return; }
        var t = await db.Templates.FirstOrDefaultAsync(x => x.Id == r.TemplateId && x.IsActive, ct) ?? throw new NotFoundException("Tasarim", r.TemplateId);
        var now = clock.GetUtcNow().UtcDateTime;
        var all = await db.TemplateMatches.Where(m => m.BusinessId == businessId).ToListAsync(ct);
        foreach (var m in all.Where(m => m.Status == TemplateMatchStatus.Accepted)) m.Status = TemplateMatchStatus.Suggested;
        var target = all.FirstOrDefault(m => m.TemplateId == t.Id);
        if (target is null)
        {
            target = new TemplateMatch { BusinessId = businessId, TemplateId = t.Id, MatchScore = t.SectorId == b.SectorId ? 0.9 : 0.5, MatchReason = "Kullanici secimi." };
            db.TemplateMatches.Add(target);
        }
        target.Status = TemplateMatchStatus.Accepted; target.ReviewedBy = user.UserId; target.ReviewedAt = now;
        audit.Add("business.template_select", nameof(Business), businessId, metadata: new { templateId = t.Id });
        await db.SaveChangesAsync(ct);
    }

    public async Task<List<DuplicateDto>> ListDuplicatesAsync(CancellationToken ct)
    {
        var rows = await db.DuplicateCandidates.AsNoTracking().Where(d => d.Status == DuplicateStatus.Pending).OrderByDescending(d => d.Similarity).Take(200).ToListAsync(ct);
        var ids = rows.SelectMany(d => new[] { d.BusinessId, d.OtherBusinessId }).Distinct().ToList();
        var names = await db.Businesses.AsNoTracking().Where(b => ids.Contains(b.Id)).ToDictionaryAsync(b => b.Id, b => b.Name, ct);
        return rows.Select(d => new DuplicateDto(d.Id, d.OtherBusinessId, $"{names.GetValueOrDefault(d.BusinessId, "?")} <-> {names.GetValueOrDefault(d.OtherBusinessId, "?")}",
            d.Reason, d.Similarity, d.Status)).ToList();
    }

    /// <summary>Mukerrer incelemesi: Merge=true ikinci kaydi pasife alir (silmez); false = farkli isletmeler.</summary>
    public async Task ResolveDuplicateAsync(Guid candidateId, DuplicateResolveRequest r, CancellationToken ct)
    {
        var d = await db.DuplicateCandidates.FirstOrDefaultAsync(x => x.Id == candidateId, ct) ?? throw new NotFoundException("Mukerrer adayi", candidateId);
        if (d.Status != DuplicateStatus.Pending) throw new AppException("INVALID_STATE", "Aday zaten incelendi.", 409);
        d.Status = r.Merge ? DuplicateStatus.Merged : DuplicateStatus.Dismissed;
        d.ReviewedBy = user.UserId; d.ReviewedAt = clock.GetUtcNow().UtcDateTime;
        var a = await db.Businesses.FirstAsync(b => b.Id == d.BusinessId, ct);
        var o = await db.Businesses.FirstAsync(b => b.Id == d.OtherBusinessId, ct);
        a.ConflictFlags = Math.Max(0, a.ConflictFlags - 1);
        o.ConflictFlags = Math.Max(0, o.ConflictFlags - 1);
        if (r.Merge) { a.MergedIntoBusinessId = o.Id; } // yeni (mukerrer) kayit listeden gizlenir; veri silinmez
        audit.Add("duplicate.resolve", nameof(DuplicateCandidate), candidateId, metadata: new { r.Merge });
        await db.SaveChangesAsync(ct);
        await pipeline.RefreshAsync(a.Id, ct);
        await pipeline.RefreshAsync(o.Id, ct);
    }
}

public record AnalysisListItem(
    Guid Id, Guid BusinessId, string BusinessName, WebsiteStatus Status, string? FailureKind, string Confidence,
    int? HttpStatusCode, string MobileViewportStatus, DateTime CheckedAt, bool IsMock, bool IsManual);
public record SuppressionDto(Guid Id, Guid BusinessId, string BusinessName, ContactChannel? Channel, string Reason, string CreatedBy, DateTime CreatedAt);
