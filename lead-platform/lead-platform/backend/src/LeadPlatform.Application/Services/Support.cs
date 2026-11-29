using FluentValidation;
using LeadPlatform.Domain;
using Microsoft.EntityFrameworkCore;

namespace LeadPlatform.Application.Services;

public static class ValidationExtensions
{
    public static void EnsureValid<T>(this IValidator<T> validator, T instance)
    {
        var result = validator.Validate(instance);
        if (result.IsValid) return;
        var errors = result.Errors.GroupBy(e => e.PropertyName)
            .ToDictionary(g => g.Key, g => g.Select(e => e.ErrorMessage).ToArray());
        throw new ValidationFailedException(errors);
    }
}

/// <summary>Kritik islemleri audit log'a ekler. Kaydetme cagiran servise aittir.</summary>
public class AuditLogger(IAppDbContext db, ICurrentUser user)
{
    public void Add(string action, string entityType, object? entityId, string? result = "ok", object? metadata = null)
    {
        db.AuditLogs.Add(new AuditLog
        {
            UserId = user.UserId,
            Action = action,
            EntityType = entityType,
            EntityId = entityId?.ToString(),
            Result = result,
            MetadataJson = metadata is null ? "{}" : Json.Serialize(metadata)
        });
    }
}

public class UsageTracker(IAppDbContext db, TimeProvider clock)
{
    private string Month => clock.GetUtcNow().ToString("yyyy-MM");

    public async Task<int> GetMonthlyCountAsync(string provider, CancellationToken ct) =>
        await db.ProviderUsages.Where(u => u.Provider == provider && u.Month == Month)
            .Select(u => u.RequestCount).FirstOrDefaultAsync(ct);

    /// <summary>
    /// Eşzamanlı işler aynı ayın ilk kaydını birlikte eklemeye çalışabilir (benzersiz indeks).
    /// Önce atomik artırma denenir; kayıt yoksa eklenir, çakışırsa tekrar artırılır.
    /// </summary>
    public async Task AddAsync(string provider, int requests, CancellationToken ct)
    {
        var month = Month;
        var now = clock.GetUtcNow().UtcDateTime;
        Task<int> Increment() => db.ProviderUsages.Where(u => u.Provider == provider && u.Month == month)
            .ExecuteUpdateAsync(s => s.SetProperty(u => u.RequestCount, u => u.RequestCount + requests)
                .SetProperty(u => u.UpdatedAt, now), ct);

        if (await Increment() > 0) return;
        var row = new ProviderUsage { Provider = provider, Month = month, RequestCount = requests };
        db.ProviderUsages.Add(row);
        try
        {
            await db.SaveChangesAsync(ct);
        }
        catch (DbUpdateException)
        {
            db.ProviderUsages.Remove(row); // başarısız ekleme izlemeden çıkar (yoksa sonraki kayıtlar da düşer)
            if (await Increment() == 0) throw;
        }
    }
}

public class BrandService(IAppDbContext db, AuditLogger audit)
{
    public async Task<BrandSettings> GetAsync(CancellationToken ct)
    {
        var s = await db.BrandSettings.FirstOrDefaultAsync(ct);
        if (s is null)
        {
            s = new BrandSettings();
            db.BrandSettings.Add(s);
            await db.SaveChangesAsync(ct);
        }
        return s;
    }

    public async Task<BrandSettings> UpdateAsync(BrandSettingsRequest r, CancellationToken ct)
    {
        var s = await GetAsync(ct);
        s.BrandName = r.BrandName?.Trim() ?? "";
        s.Intro = r.Intro?.Trim() ?? "";
        s.ServicesJson = Json.Serialize(r.Services ?? new());
        s.Tone = string.IsNullOrWhiteSpace(r.Tone) ? "kurumsal" : r.Tone.Trim();
        s.Signature = r.Signature?.Trim() ?? "";
        s.PortfolioUrl = string.IsNullOrWhiteSpace(r.PortfolioUrl) ? null : r.PortfolioUrl.Trim();
        s.BannedPhrasesJson = Json.Serialize(r.BannedPhrases ?? new());
        s.DefaultMessageTemplate = r.DefaultMessageTemplate;
        if (r.ScoringWeights != null) s.ScoringWeightsJson = Json.Serialize(r.ScoringWeights);
        s.UpdatedAt = DateTime.UtcNow;
        audit.Add("brand.update", nameof(BrandSettings), s.Id);
        await db.SaveChangesAsync(ct);
        return s;
    }
}

public record BrandSettingsRequest(
    string? BrandName, string? Intro, List<string>? Services, string? Tone, string? Signature,
    string? PortfolioUrl, List<string>? BannedPhrases, string? DefaultMessageTemplate, ScoringWeights? ScoringWeights);

/// <summary>Analiz/duzeltme sonrasi puan ve sablon eslestirmesini yeniler.</summary>
public class LeadPipeline(IAppDbContext db, TimeProvider clock)
{
    public async Task RefreshAsync(Guid businessId, CancellationToken ct)
    {
        var b = await db.Businesses.FirstOrDefaultAsync(x => x.Id == businessId, ct);
        if (b is null) return;

        var analysis = await db.WebsiteAnalyses.Where(a => a.BusinessId == businessId)
            .OrderByDescending(a => a.CheckedAt).FirstOrDefaultAsync(ct);

        // Sablon eslestirme: Accepted/Rejected kararlari korunur, onerilenler yenilenir.
        var templates = await db.Templates.Where(t => t.IsActive && t.SectorId == b.SectorId).ToListAsync(ct);
        var ranked = TemplateMatching.Rank(b.SectorId, templates);
        var old = await db.TemplateMatches.Where(m => m.BusinessId == businessId &&
            (m.Status == TemplateMatchStatus.Suggested || m.Status == TemplateMatchStatus.NoTemplate)).ToListAsync(ct);
        db.TemplateMatches.RemoveRange(old);
        var decided = await db.TemplateMatches
            .Where(m => m.BusinessId == businessId && (m.Status == TemplateMatchStatus.Accepted || m.Status == TemplateMatchStatus.Rejected))
            .Select(m => m.TemplateId).ToListAsync(ct);
        if (ranked.Count == 0)
            db.TemplateMatches.Add(new TemplateMatch { BusinessId = businessId, Status = TemplateMatchStatus.NoTemplate, MatchReason = "Bu sektor icin aktif tasarim yok." });
        foreach (var c in ranked.Where(c => !decided.Contains(c.Template.Id)))
            db.TemplateMatches.Add(new TemplateMatch { BusinessId = businessId, TemplateId = c.Template.Id, MatchScore = c.Score, MatchReason = c.Reason });

        var hasContact = !string.IsNullOrWhiteSpace(b.PublicPhone) ||
                         await db.BusinessContacts.AnyAsync(c => c.BusinessId == businessId && c.IsPublicBusinessContact, ct);
        var suppressed = await db.SuppressionList.AnyAsync(s => s.BusinessId == businessId, ct);
        var consentCleared = await db.ConsentRecords.AnyAsync(c => c.BusinessId == businessId &&
            c.ConsentStatus == ConsentStatus.Granted && c.LegalBasisReviewStatus == LegalReviewStatus.Approved, ct);

        var brand = await db.BrandSettings.FirstOrDefaultAsync(ct);
        var weights = Json.Parse(brand?.ScoringWeightsJson, new ScoringWeights());

        var score = LeadScoring.Evaluate(new ScoreInput(b, analysis, ranked.Count > 0, hasContact, suppressed, consentCleared), weights);
        db.LeadScores.Add(new LeadScore
        {
            BusinessId = businessId, TotalScore = score.Total, ScoreVersion = score.Version,
            ExplanationJson = Json.Serialize(score.Items.Select(i => new { ruleCode = i.RuleCode, points = i.Points, explanation = i.Explanation })),
            SendingBlocked = score.SendingBlocked, EvaluatedAt = clock.GetUtcNow().UtcDateTime
        });
        b.CurrentScore = score.Total;
        b.UpdatedAt = clock.GetUtcNow().UtcDateTime;
        await db.SaveChangesAsync(ct);
    }
}
