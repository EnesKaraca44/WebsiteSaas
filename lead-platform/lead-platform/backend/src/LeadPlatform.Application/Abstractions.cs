using System.Text.Json;
using LeadPlatform.Domain;
using Microsoft.EntityFrameworkCore;

namespace LeadPlatform.Application;

public interface IAppDbContext
{
    DbSet<City> Cities { get; }
    DbSet<Sector> Sectors { get; }
    DbSet<Campaign> Campaigns { get; }
    DbSet<CampaignCity> CampaignCities { get; }
    DbSet<CampaignSector> CampaignSectors { get; }
    DbSet<CampaignBusiness> CampaignBusinesses { get; }
    DbSet<DiscoveryJob> DiscoveryJobs { get; }
    DbSet<AnalysisJob> AnalysisJobs { get; }
    DbSet<Business> Businesses { get; }
    DbSet<BusinessContact> BusinessContacts { get; }
    DbSet<DuplicateCandidate> DuplicateCandidates { get; }
    DbSet<WebsiteAnalysis> WebsiteAnalyses { get; }
    DbSet<Template> Templates { get; }
    DbSet<TemplateMatch> TemplateMatches { get; }
    DbSet<LeadScore> LeadScores { get; }
    DbSet<MessageDraft> MessageDrafts { get; }
    DbSet<ConsentRecord> ConsentRecords { get; }
    DbSet<OutreachLog> OutreachLogs { get; }
    DbSet<SuppressionEntry> SuppressionList { get; }
    DbSet<AuditLog> AuditLogs { get; }
    DbSet<AdminUser> AdminUsers { get; }
    DbSet<ProviderUsage> ProviderUsages { get; }
    DbSet<BrandSettings> BrandSettings { get; }
    Task<int> SaveChangesAsync(CancellationToken cancellationToken = default);
}

public interface ICurrentUser
{
    string? UserId { get; }
}

public class AppOptions
{
    public const string Section = "App";
    public bool OutreachSendingEnabled { get; set; } = false;
    public int MonthlyDiscoveryRequestLimit { get; set; } = 300;
    public int DiscoveryCooldownDays { get; set; } = 7;
    public int DiscoveryPageSize { get; set; } = 20;
    public int MaxPagesPerJob { get; set; } = 3;
    public int NotFoundMinConfirmations { get; set; } = 2;
    public int NotFoundMinGapMinutes { get; set; } = 60;
    public int MaxConcurrentDiscoveryJobs { get; set; } = 2;
    public int MaxConcurrentBrowserJobs { get; set; } = 2;
    public int StaleJobMinutes { get; set; } = 15;
    public int RetryBaseSeconds { get; set; } = 30;
    public bool RunBackgroundJobs { get; set; } = true;
    public double PollSeconds { get; set; } = 2;
}

// ---------------- Discovery provider ----------------

public record DiscoveryQuery(
    string City, string Sector, string SearchTerm, string? PageToken, int PageSize,
    string Language = "tr", string Region = "TR");

public record DiscoveredBusiness(
    string Provider, string ProviderPlaceId, string Name, string? Category, string? Address,
    string? PublicPhone, string? WebsiteUrl, string? BusinessProfileUrl, bool IsOperational,
    bool IsMock, DateTime RetrievedAt);

public record DiscoveryPageResult(
    IReadOnlyList<DiscoveredBusiness> Items, string? NextPageToken, bool HasMore,
    string Provider, DateTime RetrievedAt, int RequestsUsed);

public record BusinessDetailsResult(DiscoveredBusiness Business);

public interface IBusinessDiscoveryProvider
{
    string Name { get; }
    bool IsMock { get; }
    Task<DiscoveryPageResult> SearchAsync(DiscoveryQuery query, CancellationToken cancellationToken);
    Task<BusinessDetailsResult?> GetDetailsAsync(string providerPlaceId, CancellationToken cancellationToken);
}

/// <summary>Saglayici hatasi. Transient=true ise tekrar denenebilir.</summary>
public class ProviderException : Exception
{
    public string Code { get; }
    public bool Transient { get; }
    public ProviderException(string code, string message, bool transient) : base(message) { Code = code; Transient = transient; }
}

// ---------------- Website analyzer ----------------

public record WebsiteAnalysisRequest(Guid BusinessId, string WebsiteUrl, AnalysisProfile Profile);

public record WebsiteAnalysisResult(
    string Status,                     // Active | Inaccessible | Unverified
    string? FinalUrl,
    int? HttpStatusCode,
    string? Title,
    string? MetaDescription,
    bool? HasContactPage,
    bool? HasServicesPage,
    bool? HasAboutPage,
    bool? HasBookingFlow,
    string MobileViewportCheck,        // Passed | Failed | NotChecked
    string? FailureKind,
    string Confidence,
    IReadOnlyList<string> Warnings,
    IReadOnlyDictionary<string, object?> Evidence,
    string AnalyzerVersion,
    bool IsMock,
    DateTime CheckedAt);

public interface IWebsiteAnalyzer
{
    Task<WebsiteAnalysisResult> AnalyzeAsync(WebsiteAnalysisRequest request, CancellationToken cancellationToken);
}

// ---------------- AI drafts & outreach ----------------

public record DraftContext(
    Business Business, string SectorName, string CityName, WebsiteAnalysis? Analysis,
    Template? Template, bool IncludeDemoUrl, BrandSettings Brand, ContactChannel Channel, int MaxLength);

public record DraftOutput(
    string? Subject, string Message, IReadOnlyList<string> PersonalizationFacts,
    IReadOnlyList<string> ClaimsUsed, Guid? TemplateId, string? DemoUrl,
    bool RequiresHumanReview, IReadOnlyList<string> Warnings, string PromptVersion, string ModelName);

public interface IDraftGenerator
{
    string Name { get; }
    Task<DraftOutput> GenerateAsync(DraftContext context, CancellationToken cancellationToken);
}

public record ApprovedMessage(Guid DraftId, Guid BusinessId, ContactChannel Channel, string? Subject, string Body, string IdempotencyKey);
public record SendResult(bool Success, string? ProviderMessageId, string? FailureCode, string? FailureMessage);

public interface IOutreachChannel
{
    string Name { get; }
    bool Supports(ContactChannel channel);
    Task<SendResult> SendAsync(ApprovedMessage message, CancellationToken cancellationToken);
}

// ---------------- Errors ----------------

public class AppException : Exception
{
    public string Code { get; }
    public int Status { get; }
    public AppException(string code, string message, int status = 400) : base(message) { Code = code; Status = status; }
}

public class NotFoundException : AppException
{
    public NotFoundException(string entity, object? id = null)
        : base("NOT_FOUND", $"{entity} bulunamadi{(id is null ? "" : $": {id}")}.", 404) { }
}

public class ValidationFailedException : AppException
{
    public IDictionary<string, string[]> Errors { get; }
    public ValidationFailedException(IDictionary<string, string[]> errors)
        : base("VALIDATION_FAILED", "Girdi dogrulamasi basarisiz.", 400) { Errors = errors; }
    public ValidationFailedException(string field, string message)
        : this(new Dictionary<string, string[]> { [field] = new[] { message } }) { }
}

public static class Json
{
    public static readonly JsonSerializerOptions Options = new(JsonSerializerDefaults.Web);
    public static string Serialize<T>(T value) => JsonSerializer.Serialize(value, Options);
    public static T Parse<T>(string? json, T fallback)
    {
        if (string.IsNullOrWhiteSpace(json)) return fallback;
        try { return JsonSerializer.Deserialize<T>(json, Options) ?? fallback; }
        catch (JsonException) { return fallback; }
    }
    public static List<string> StringList(string? json) => Parse(json, new List<string>());
}

public record PagedResult<T>(IReadOnlyList<T> Items, int Page, int PageSize, int TotalCount)
{
    public int TotalPages => PageSize <= 0 ? 0 : (int)Math.Ceiling(TotalCount / (double)PageSize);
}
