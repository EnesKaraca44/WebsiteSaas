using LeadPlatform.Domain;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;

namespace LeadPlatform.Application.Services;

public record GenerateDraftRequest(ContactChannel Channel, bool IncludeDemoUrl, Guid? TemplateId, string? ManualBody, string? ManualSubject);
public record UpdateDraftRequest(string? Subject, string Body, string? DemoUrl);
public record ApproveDraftRequest(string ConfirmedBody);
public record RejectDraftRequest(string? Reason);
public record SendRequest(string? IdempotencyKey);

public record ComplianceDto(bool Passed, List<ComplianceReason> Reasons);
public record ComplianceReason(string Code, string Message);

public record DraftDto(
    Guid Id, Guid BusinessId, string BusinessName, Guid? TemplateId, ContactChannel Channel, string? Subject, string Body,
    string? DemoUrl, MessageStatus Status, string PromptVersion, string ModelName, bool IsManual, List<string> Claims,
    List<string> Warnings, bool IsMock, DateTime CreatedAt, DateTime UpdatedAt, string? ApprovedBy, DateTime? ApprovedAt,
    ComplianceDto Compliance);

public record OutreachLogDto(
    Guid Id, Guid BusinessId, string BusinessName, Guid MessageDraftId, ContactChannel Channel, MessageStatus Status,
    string? ProviderMessageId, DateTime AttemptedAt, DateTime? SentAt, string? FailureCode, string? FailureMessage);

public class DraftService(
    IAppDbContext db, IDraftGenerator generator, BrandService brandService, AuditLogger audit,
    IEnumerable<IOutreachChannel> channels, IOptions<AppOptions> options, TimeProvider clock, ICurrentUser user)
{
    private readonly AppOptions _o = options.Value;
    private static int MaxLength(ContactChannel c) => c switch { ContactChannel.Sms => 320, ContactChannel.WhatsApp => 1000, _ => 2000 };

    public async Task<DraftDto> GenerateAsync(Guid businessId, GenerateDraftRequest r, CancellationToken ct)
    {
        var b = await db.Businesses.Include(x => x.City).Include(x => x.Sector).FirstOrDefaultAsync(x => x.Id == businessId, ct)
                ?? throw new NotFoundException("Isletme", businessId);
        var brand = await brandService.GetAsync(ct);
        var analysis = await db.WebsiteAnalyses.Where(a => a.BusinessId == businessId).OrderByDescending(a => a.CheckedAt).FirstOrDefaultAsync(ct);

        Template? template = null;
        if (r.TemplateId.HasValue)
            template = await db.Templates.FirstOrDefaultAsync(t => t.Id == r.TemplateId && t.IsActive, ct) ?? throw new NotFoundException("Tasarim", r.TemplateId);
        else
        {
            var accepted = await db.TemplateMatches.Include(m => m.Template)
                .Where(m => m.BusinessId == businessId && m.TemplateId != null && m.Status != TemplateMatchStatus.Rejected)
                .OrderBy(m => m.Status == TemplateMatchStatus.Accepted ? 0 : 1).ThenByDescending(m => m.MatchScore).FirstOrDefaultAsync(ct);
            template = accepted?.Template;
        }

        MessageDraft draft;
        if (!string.IsNullOrWhiteSpace(r.ManualBody))
        {
            draft = new MessageDraft
            {
                BusinessId = businessId, Channel = r.Channel, Subject = r.ManualSubject, Body = r.ManualBody.Trim(), IsManual = true,
                PromptVersion = "manual", ModelName = "manual", TemplateId = template?.Id
            };
        }
        else
        {
            DraftOutput output;
            try
            {
                output = await generator.GenerateAsync(new DraftContext(b, b.Sector?.Name ?? "", b.City?.Name ?? "", analysis, template,
                    r.IncludeDemoUrl, brand, r.Channel, MaxLength(r.Channel)), ct);
            }
            catch (OperationCanceledException) { throw; }
            catch (Exception)
            {
                // AI hata verirse sistem calismaya devam eder; kullanici manuel metin girebilir.
                throw new AppException("AI_UNAVAILABLE", "AI saglayicisi yanit vermedi. Manuel metin girerek taslak olusturabilirsiniz.", 503);
            }
            draft = new MessageDraft
            {
                BusinessId = businessId, Channel = r.Channel, Subject = output.Subject, Body = output.Message, TemplateId = output.TemplateId,
                DemoUrl = output.DemoUrl, PromptVersion = output.PromptVersion, ModelName = output.ModelName,
                ClaimsJson = Json.Serialize(output.ClaimsUsed)
            };
        }

        var validation = await ValidateAsync(draft, b, brand, ct);
        draft.WarningsJson = Json.Serialize(validation.Errors.Concat(validation.Warnings));
        db.MessageDrafts.Add(draft);
        audit.Add("draft.create", nameof(MessageDraft), draft.Id, metadata: new { businessId, draft.Channel, draft.IsManual, draft.ModelName });
        await db.SaveChangesAsync(ct);
        return await GetAsync(draft.Id, ct);
    }

    public async Task<PagedResult<DraftDto>> ListAsync(MessageStatus? status, Guid? businessId, int page, int pageSize, CancellationToken ct)
    {
        page = Math.Max(1, page); pageSize = Math.Clamp(pageSize, 1, 100);
        var q = db.MessageDrafts.AsNoTracking().AsQueryable();
        if (status.HasValue) q = q.Where(d => d.Status == status);
        if (businessId.HasValue) q = q.Where(d => d.BusinessId == businessId);
        var total = await q.CountAsync(ct);
        var ids = await q.OrderByDescending(d => d.UpdatedAt).Skip((page - 1) * pageSize).Take(pageSize).Select(d => d.Id).ToListAsync(ct);
        var items = new List<DraftDto>();
        foreach (var id in ids) items.Add(await GetAsync(id, ct));
        return new(items, page, pageSize, total);
    }

    public async Task<DraftDto> GetAsync(Guid id, CancellationToken ct)
    {
        var d = await db.MessageDrafts.AsNoTracking().Include(x => x.Business).FirstOrDefaultAsync(x => x.Id == id, ct)
                ?? throw new NotFoundException("Taslak", id);
        var compliance = await EvaluateComplianceAsync(d, d.Business!, ct);
        return ToDto(d, compliance);
    }

    public async Task<DraftDto> UpdateAsync(Guid id, UpdateDraftRequest r, CancellationToken ct)
    {
        if (string.IsNullOrWhiteSpace(r.Body)) throw new ValidationFailedException("body", "Mesaj govdesi bos olamaz.");
        var d = await db.MessageDrafts.Include(x => x.Business).FirstOrDefaultAsync(x => x.Id == id, ct) ?? throw new NotFoundException("Taslak", id);
        if (d.Status is MessageStatus.Sent or MessageStatus.Queued or MessageStatus.Suppressed or MessageStatus.Cancelled)
            throw new AppException("INVALID_STATE", $"{d.Status} durumundaki taslak duzenlenemez.", 409);

        d.Subject = r.Subject; d.Body = r.Body.Trim(); d.DemoUrl = string.IsNullOrWhiteSpace(r.DemoUrl) ? null : r.DemoUrl.Trim();
        d.UpdatedAt = clock.GetUtcNow().UtcDateTime;
        // Duzenleme onayi gecersiz kilar.
        d.ApprovedBody = null; d.ApprovedBy = null; d.ApprovedAt = null; d.BlockReasonsJson = null;
        if (d.Status != MessageStatus.Draft) d.Status = MessageStatus.Draft;
        var brand = await brandService.GetAsync(ct);
        var v = await ValidateAsync(d, d.Business!, brand, ct);
        d.WarningsJson = Json.Serialize(v.Errors.Concat(v.Warnings));
        audit.Add("draft.update", nameof(MessageDraft), id);
        await db.SaveChangesAsync(ct);
        return await GetAsync(id, ct);
    }

    public async Task<DraftDto> SubmitReviewAsync(Guid id, CancellationToken ct)
    {
        var d = await db.MessageDrafts.Include(x => x.Business).FirstOrDefaultAsync(x => x.Id == id, ct) ?? throw new NotFoundException("Taslak", id);
        var v = await ValidateAsync(d, d.Business!, await brandService.GetAsync(ct), ct);
        if (!v.IsValid)
            throw new AppException("CLAIMS_INVALID", "Taslak dogrulanmamis iddialar iceriyor: " + string.Join(" | ", v.Errors), 422);
        DraftWorkflow.Transition(d, MessageStatus.PendingReview);
        audit.Add("draft.submit_review", nameof(MessageDraft), id);
        await db.SaveChangesAsync(ct);
        return await GetAsync(id, ct);
    }

    /// <summary>Kullanici, gonderilecek metnin tamamini gormeden onay veremez: ConfirmedBody guncel metinle birebir eslesmeli.</summary>
    public async Task<DraftDto> ApproveAsync(Guid id, ApproveDraftRequest r, CancellationToken ct)
    {
        var d = await db.MessageDrafts.Include(x => x.Business).FirstOrDefaultAsync(x => x.Id == id, ct) ?? throw new NotFoundException("Taslak", id);
        if (Canon(r.ConfirmedBody) != Canon(d.Body))
            throw new AppException("BODY_MISMATCH", "Onaylanan metin guncel taslakla eslesmiyor. Metni yeniden gorup onaylayin.", 409);
        var v = await ValidateAsync(d, d.Business!, await brandService.GetAsync(ct), ct);
        if (!v.IsValid)
            throw new AppException("CLAIMS_INVALID", "Taslak dogrulanmamis iddialar iceriyor: " + string.Join(" | ", v.Errors), 422);
        DraftWorkflow.Transition(d, MessageStatus.Approved);
        d.ApprovedBody = d.Body; d.ApprovedBy = user.UserId; d.ApprovedAt = clock.GetUtcNow().UtcDateTime;
        audit.Add("draft.approve", nameof(MessageDraft), id);
        await db.SaveChangesAsync(ct);
        return await GetAsync(id, ct);
    }

    public async Task<DraftDto> RejectAsync(Guid id, RejectDraftRequest r, CancellationToken ct)
    {
        var d = await db.MessageDrafts.FirstOrDefaultAsync(x => x.Id == id, ct) ?? throw new NotFoundException("Taslak", id);
        DraftWorkflow.Transition(d, MessageStatus.Rejected);
        audit.Add("draft.reject", nameof(MessageDraft), id, metadata: new { r.Reason });
        await db.SaveChangesAsync(ct);
        return await GetAsync(id, ct);
    }

    private static string Canon(string s) => s.Replace("\r\n", "\n").Trim();

    private async Task<ClaimsValidation> ValidateAsync(MessageDraft d, Business b, BrandSettings brand, CancellationToken ct)
    {
        var analysis = await db.WebsiteAnalyses.AsNoTracking().Where(a => a.BusinessId == b.Id).OrderByDescending(a => a.CheckedAt).FirstOrDefaultAsync(ct);
        var allowed = new List<string>();
        if (!string.IsNullOrWhiteSpace(brand.PortfolioUrl)) allowed.Add(brand.PortfolioUrl!);
        var templates = await db.Templates.AsNoTracking().Where(t => t.IsActive && (t.SectorId == b.SectorId || t.Id == d.TemplateId)).ToListAsync(ct);
        foreach (var t in templates)
        {
            if (t.DemoUrl != null) allowed.Add(t.DemoUrl);
            if (t.PortfolioUrl != null) allowed.Add(t.PortfolioUrl);
        }
        return DraftClaimsValidator.Validate(d.Subject, d.Body, b, analysis, allowed, Json.StringList(brand.BannedPhrasesJson), MaxLength(d.Channel));
    }

    private async Task<ComplianceDto> EvaluateComplianceAsync(MessageDraft d, Business b, CancellationToken ct)
    {
        var consents = await db.ConsentRecords.AsNoTracking().Where(c => c.BusinessId == b.Id).ToListAsync(ct);
        var supp = await db.SuppressionList.AsNoTracking().Where(s => s.BusinessId == b.Id).ToListAsync(ct);
        var hasContact = d.Channel switch
        {
            ContactChannel.Phone or ContactChannel.WhatsApp or ContactChannel.Sms =>
                !string.IsNullOrWhiteSpace(b.PublicPhone) || await db.BusinessContacts.AnyAsync(c => c.BusinessId == b.Id && c.Channel == d.Channel, ct),
            _ => await db.BusinessContacts.AnyAsync(c => c.BusinessId == b.Id && c.Channel == d.Channel, ct)
        };
        var r = ComplianceGate.Evaluate(new ComplianceInput(d, b, consents, supp, _o.OutreachSendingEnabled,
            channels.Any(c => c.Supports(d.Channel)), hasContact));
        return new(r.Passed, r.Reasons.Select(c => new ComplianceReason(c, ComplianceGate.Messages[c])).ToList());
    }

    public async Task<ComplianceDto> ComplianceAsync(Guid id, CancellationToken ct)
    {
        var d = await db.MessageDrafts.AsNoTracking().Include(x => x.Business).FirstOrDefaultAsync(x => x.Id == id, ct) ?? throw new NotFoundException("Taslak", id);
        return await EvaluateComplianceAsync(d, d.Business!, ct);
    }

    private static DraftDto ToDto(MessageDraft d, ComplianceDto c) => new(
        d.Id, d.BusinessId, d.Business?.Name ?? "", d.TemplateId, d.Channel, d.Subject, d.Body, d.DemoUrl, d.Status,
        d.PromptVersion, d.ModelName, d.IsManual, Json.StringList(d.ClaimsJson), Json.StringList(d.WarningsJson),
        d.Business?.IsMock ?? false, d.CreatedAt, d.UpdatedAt, d.ApprovedBy, d.ApprovedAt, c);
}

public class OutreachService(
    IAppDbContext db, IEnumerable<IOutreachChannel> channels, DraftService drafts, AuditLogger audit, TimeProvider clock)
{
    /// <summary>
    /// Gonderim: idempotency anahtari + tekrar gonderim korumasi + son uygunluk kontrolu.
    /// Kontrol gecmezse taslak Blocked olur ve log yazilir; hicbir sey gonderilmez.
    /// </summary>
    public async Task<OutreachLogDto> SendAsync(Guid draftId, string? idempotencyKey, CancellationToken ct)
    {
        var key = string.IsNullOrWhiteSpace(idempotencyKey) ? $"draft-{draftId}" : idempotencyKey.Trim();
        var existing = await db.OutreachLogs.AsNoTracking().FirstOrDefaultAsync(l => l.IdempotencyKey == key, ct);
        if (existing != null) return await ToDtoAsync(existing, ct); // ayni istek tekrarlandi

        var d = await db.MessageDrafts.Include(x => x.Business).FirstOrDefaultAsync(x => x.Id == draftId, ct) ?? throw new NotFoundException("Taslak", draftId);
        if (d.Status == MessageStatus.Sent || await db.OutreachLogs.AnyAsync(l => l.MessageDraftId == draftId && l.Status == MessageStatus.Sent, ct))
            throw new AppException("ALREADY_SENT", "Bu taslak zaten gonderilmis.", 409);

        var compliance = await drafts.ComplianceAsync(draftId, ct);
        var now = clock.GetUtcNow().UtcDateTime;
        if (!compliance.Passed)
        {
            var codes = string.Join(",", compliance.Reasons.Select(r => r.Code));
            if (DraftWorkflow.CanTransition(d.Status, MessageStatus.Blocked)) DraftWorkflow.Transition(d, MessageStatus.Blocked);
            d.BlockReasonsJson = Json.Serialize(compliance.Reasons.Select(r => r.Code));
            var blocked = new OutreachLog
            {
                BusinessId = d.BusinessId, MessageDraftId = d.Id, Channel = d.Channel, Status = MessageStatus.Blocked,
                IdempotencyKey = key, AttemptedAt = now, FailureCode = "COMPLIANCE_BLOCKED", FailureMessage = codes
            };
            db.OutreachLogs.Add(blocked);
            audit.Add("outreach.blocked", nameof(MessageDraft), d.Id, result: "blocked", metadata: new { codes });
            await db.SaveChangesAsync(ct);
            return await ToDtoAsync(blocked, ct);
        }

        var channel = channels.First(c => c.Supports(d.Channel));
        if (d.Status == MessageStatus.Approved) DraftWorkflow.Transition(d, MessageStatus.Queued);
        var log = new OutreachLog
        {
            BusinessId = d.BusinessId, MessageDraftId = d.Id, Channel = d.Channel, Status = MessageStatus.Queued,
            IdempotencyKey = key, AttemptedAt = now
        };
        db.OutreachLogs.Add(log);
        await db.SaveChangesAsync(ct); // gonderimden once kaydet: cift gonderim korumasi

        var result = await channel.SendAsync(new ApprovedMessage(d.Id, d.BusinessId, d.Channel, d.Subject, d.ApprovedBody ?? d.Body, key), ct);
        if (result.Success)
        {
            DraftWorkflow.Transition(d, MessageStatus.Sent);
            log.Status = MessageStatus.Sent; log.SentAt = clock.GetUtcNow().UtcDateTime; log.ProviderMessageId = result.ProviderMessageId;
        }
        else
        {
            DraftWorkflow.Transition(d, MessageStatus.Failed);
            log.Status = MessageStatus.Failed; log.FailureCode = result.FailureCode; log.FailureMessage = result.FailureMessage;
        }
        audit.Add("outreach.send", nameof(MessageDraft), d.Id, result: log.Status.ToString(), metadata: new { channel = channel.Name });
        await db.SaveChangesAsync(ct);
        return await ToDtoAsync(log, ct);
    }

    public async Task<PagedResult<OutreachLogDto>> ListAsync(int page, int pageSize, CancellationToken ct)
    {
        page = Math.Max(1, page); pageSize = Math.Clamp(pageSize, 1, 200);
        var q = db.OutreachLogs.AsNoTracking();
        var total = await q.CountAsync(ct);
        var rows = await q.OrderByDescending(l => l.AttemptedAt).Skip((page - 1) * pageSize).Take(pageSize).ToListAsync(ct);
        var bids = rows.Select(r => r.BusinessId).ToList();
        var names = await db.Businesses.AsNoTracking().Where(b => bids.Contains(b.Id)).ToDictionaryAsync(b => b.Id, b => b.Name, ct);
        return new(rows.Select(l => ToDto(l, names.GetValueOrDefault(l.BusinessId, "?"))).ToList(), page, pageSize, total);
    }

    private async Task<OutreachLogDto> ToDtoAsync(OutreachLog l, CancellationToken ct) =>
        ToDto(l, await db.Businesses.AsNoTracking().Where(b => b.Id == l.BusinessId).Select(b => b.Name).FirstOrDefaultAsync(ct) ?? "?");

    private static OutreachLogDto ToDto(OutreachLog l, string name) => new(
        l.Id, l.BusinessId, name, l.MessageDraftId, l.Channel, l.Status, l.ProviderMessageId, l.AttemptedAt, l.SentAt, l.FailureCode, l.FailureMessage);
}

public record DashboardSummary(
    int TotalBusinesses, int Analyzed, int NoWebsiteVerified, int ImprovementOpportunities, int SocialOnly, int NeedsReview,
    int PendingDuplicateReviews, int PendingReviewDrafts, int BlockedOutreach, bool IncludesMock, int MockBusinesses);
public record CountItem(string Label, int Count);
public record CampaignPerformance(Guid Id, string Name, CampaignStatus Status, int Businesses, int Analyzed, int NoWebsiteVerified, double AvgScore);
public record DashboardDistributions(List<CountItem> ByCity, List<CountItem> BySector, List<CountItem> ByWebsiteStatus, List<CountItem> ScoreBuckets);

public class DashboardService(IAppDbContext db)
{
    private IQueryable<Business> Scope(bool includeMock) =>
        db.Businesses.AsNoTracking().Where(b => b.MergedIntoBusinessId == null && (includeMock || !b.IsMock));

    public async Task<DashboardSummary> SummaryAsync(bool includeMock, CancellationToken ct)
    {
        var q = Scope(includeMock);
        var activeIds = await q.Where(b => b.WebsiteStatus == WebsiteStatus.Active).Select(b => b.Id).ToListAsync(ct);
        var analyses = await db.WebsiteAnalyses.AsNoTracking().Where(a => activeIds.Contains(a.BusinessId)).ToListAsync(ct);
        var improvement = analyses.GroupBy(a => a.BusinessId).Count(g => DigitalStateResolver.ImprovementSignals(g.OrderByDescending(a => a.CheckedAt).First()).Count > 0);

        return new(
            await q.CountAsync(ct),
            await q.CountAsync(b => b.WebsiteStatus != WebsiteStatus.Pending, ct),
            await q.CountAsync(b => b.WebsiteStatus == WebsiteStatus.NotFound, ct),
            improvement,
            await q.CountAsync(b => b.WebsiteKind == WebsiteKind.SocialOnly, ct),
            await q.CountAsync(b => b.ReviewStatus == ReviewStatus.NeedsReview, ct),
            await db.DuplicateCandidates.CountAsync(d => d.Status == DuplicateStatus.Pending, ct),
            await db.MessageDrafts.CountAsync(d => d.Status == MessageStatus.PendingReview, ct),
            await db.OutreachLogs.CountAsync(l => l.Status == MessageStatus.Blocked, ct),
            includeMock,
            await db.Businesses.CountAsync(b => b.IsMock, ct));
    }

    public async Task<DashboardDistributions> DistributionsAsync(bool includeMock, CancellationToken ct)
    {
        var q = Scope(includeMock);
        var byCity = await q.GroupBy(b => b.City!.Name).Select(g => new CountItem(g.Key, g.Count())).ToListAsync(ct);
        var bySector = await q.GroupBy(b => b.Sector!.Name).Select(g => new CountItem(g.Key, g.Count())).ToListAsync(ct);
        var byStatus = (await q.GroupBy(b => b.WebsiteStatus).Select(g => new { g.Key, C = g.Count() }).ToListAsync(ct))
            .Select(x => new CountItem(x.Key.ToString(), x.C)).ToList();
        var scores = await q.Where(b => b.CurrentScore != null).Select(b => b.CurrentScore!.Value).ToListAsync(ct);
        var buckets = new[] { (0, 19), (20, 39), (40, 59), (60, 79), (80, 100) }
            .Select(r => new CountItem($"{r.Item1}-{r.Item2}", scores.Count(s => s >= r.Item1 && s <= r.Item2))).ToList();
        return new(byCity.OrderByDescending(x => x.Count).ToList(), bySector.OrderByDescending(x => x.Count).ToList(), byStatus, buckets);
    }

    public async Task<List<CampaignPerformance>> CampaignPerformanceAsync(bool includeMock, CancellationToken ct)
    {
        var campaigns = await db.Campaigns.AsNoTracking().OrderByDescending(c => c.CreatedAt).Take(20).ToListAsync(ct);
        var result = new List<CampaignPerformance>();
        foreach (var c in campaigns)
        {
            var bq = db.CampaignBusinesses.Where(x => x.CampaignId == c.Id)
                .Join(db.Businesses.Where(b => includeMock || !b.IsMock), x => x.BusinessId, b => b.Id, (x, b) => b);
            var scores = await bq.Where(b => b.CurrentScore != null).Select(b => b.CurrentScore!.Value).ToListAsync(ct);
            result.Add(new(c.Id, c.Name, c.Status, await bq.CountAsync(ct), await bq.CountAsync(b => b.WebsiteStatus != WebsiteStatus.Pending, ct),
                await bq.CountAsync(b => b.WebsiteStatus == WebsiteStatus.NotFound, ct), scores.Count == 0 ? 0 : Math.Round(scores.Average(), 1)));
        }
        return result;
    }

    public async Task<object> UsageAsync(IOptions<AppOptions> options, string provider, CancellationToken ct)
    {
        var month = DateTime.UtcNow.ToString("yyyy-MM");
        var used = await db.ProviderUsages.Where(u => u.Provider == provider && u.Month == month).Select(u => u.RequestCount).FirstOrDefaultAsync(ct);
        return new { provider, month, used, limit = options.Value.MonthlyDiscoveryRequestLimit };
    }
}
