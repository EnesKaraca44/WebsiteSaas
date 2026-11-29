namespace LeadPlatform.Domain;

public abstract class Entity
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}

public class City : Entity
{
    public string Name { get; set; } = "";
    public string CountryCode { get; set; } = "TR";
    public string? Region { get; set; }
    public bool IsActive { get; set; } = true;
    public bool IsSeed { get; set; }
}

public class Sector : Entity
{
    public string Name { get; set; } = "";
    public string Slug { get; set; } = "";
    public string? Description { get; set; }
    /// <summary>JSON dizi: saglayici arama terimleri.</summary>
    public string SearchKeywordsJson { get; set; } = "[]";
    public bool IsActive { get; set; } = true;
    public bool IsSeed { get; set; }
}

public class Campaign : Entity
{
    public string Name { get; set; } = "";
    public CampaignStatus Status { get; set; } = CampaignStatus.Draft;
    public AnalysisProfile AnalysisProfile { get; set; } = AnalysisProfile.Basic;
    public int? MaxResultsPerCombination { get; set; }
    public string? Note { get; set; }
    public DateTime? StartedAt { get; set; }
    public DateTime? CompletedAt { get; set; }
    public string CreatedBy { get; set; } = "";
    public List<CampaignCity> Cities { get; set; } = new();
    public List<CampaignSector> Sectors { get; set; } = new();
}

public class CampaignCity { public Guid CampaignId { get; set; } public Guid CityId { get; set; } public City? City { get; set; } }
public class CampaignSector { public Guid CampaignId { get; set; } public Guid SectorId { get; set; } public Sector? Sector { get; set; } }
public class CampaignBusiness { public Guid CampaignId { get; set; } public Guid BusinessId { get; set; } public DateTime AddedAt { get; set; } = DateTime.UtcNow; }

public class DiscoveryJob : Entity
{
    public Guid CampaignId { get; set; }
    public Guid CityId { get; set; }
    public Guid SectorId { get; set; }
    public string Provider { get; set; } = "";
    public JobStatus Status { get; set; } = JobStatus.Pending;
    public int AttemptCount { get; set; }
    public int MaxAttempts { get; set; } = 3;
    public DateTime? NextAttemptAt { get; set; }
    public DateTime? StartedAt { get; set; }
    public DateTime? CompletedAt { get; set; }
    public string? PageToken { get; set; }
    public int PagesFetched { get; set; }
    public int ItemsFound { get; set; }
    public int NewBusinesses { get; set; }
    public int DuplicatesSkipped { get; set; }
    public string? ErrorCode { get; set; }
    public string? ErrorMessage { get; set; }
}

public class AnalysisJob : Entity
{
    public Guid? CampaignId { get; set; }
    public Guid BusinessId { get; set; }
    public AnalysisProfile Profile { get; set; } = AnalysisProfile.Basic;
    public JobStatus Status { get; set; } = JobStatus.Pending;
    public int AttemptCount { get; set; }
    public int MaxAttempts { get; set; } = 3;
    public DateTime? NextAttemptAt { get; set; }
    public DateTime? StartedAt { get; set; }
    public DateTime? CompletedAt { get; set; }
    public bool IsManual { get; set; }
    public string? ErrorCode { get; set; }
    public string? ErrorMessage { get; set; }
}

public class Business : Entity
{
    public string Provider { get; set; } = "";
    public string ProviderPlaceId { get; set; } = "";
    public string Name { get; set; } = "";
    public string NormalizedName { get; set; } = "";
    public Guid? SectorId { get; set; }
    public Guid? CityId { get; set; }
    public string? Address { get; set; }
    public string? PublicPhone { get; set; }
    public string? NormalizedPhone { get; set; }
    public string? WebsiteUrl { get; set; }
    public string? WebsiteDomain { get; set; }
    public WebsiteKind WebsiteKind { get; set; } = WebsiteKind.None;
    public string? BusinessProfileUrl { get; set; }
    public WebsiteStatus WebsiteStatus { get; set; } = WebsiteStatus.Pending;
    public ReviewStatus ReviewStatus { get; set; } = ReviewStatus.NeedsReview;
    public DateTime SourceRetrievedAt { get; set; } = DateTime.UtcNow;
    public DateTime? LastVerifiedAt { get; set; }
    public bool IsMock { get; set; }
    public bool IsOperational { get; set; } = true;
    /// <summary>Bekleyen mukerrer/celiskili kayit adedi.</summary>
    public int ConflictFlags { get; set; }
    public int? CurrentScore { get; set; }
    public Guid? MergedIntoBusinessId { get; set; }
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
    public City? City { get; set; }
    public Sector? Sector { get; set; }
}

public class BusinessContact : Entity
{
    public Guid BusinessId { get; set; }
    public ContactChannel Channel { get; set; }
    public string Value { get; set; } = "";
    public bool IsPublicBusinessContact { get; set; } = true;
    public string VerificationStatus { get; set; } = "Unverified";
    public string? SourceUrl { get; set; }
    public DateTime RetrievedAt { get; set; } = DateTime.UtcNow;
}

public class DuplicateCandidate : Entity
{
    public Guid BusinessId { get; set; }
    public Guid OtherBusinessId { get; set; }
    public string Reason { get; set; } = "";
    public double Similarity { get; set; }
    public DuplicateStatus Status { get; set; } = DuplicateStatus.Pending;
    public string? ReviewedBy { get; set; }
    public DateTime? ReviewedAt { get; set; }
}

public class WebsiteAnalysis : Entity
{
    public Guid BusinessId { get; set; }
    public WebsiteStatus Status { get; set; }
    public string? FinalUrl { get; set; }
    public int? HttpStatusCode { get; set; }
    public string? PageTitle { get; set; }
    public string? MetaDescription { get; set; }
    public bool? HasContactPage { get; set; }
    public bool? HasServicesPage { get; set; }
    public bool? HasAboutPage { get; set; }
    public bool? HasBookingFlow { get; set; }
    /// <summary>Passed | Failed | NotChecked</summary>
    public string MobileViewportStatus { get; set; } = "NotChecked";
    public string? FailureKind { get; set; }
    /// <summary>Low | Medium | High</summary>
    public string Confidence { get; set; } = "Low";
    public string WarningsJson { get; set; } = "[]";
    public string EvidenceJson { get; set; } = "{}";
    public DateTime CheckedAt { get; set; } = DateTime.UtcNow;
    public string AnalyzerVersion { get; set; } = "";
    public bool IsMock { get; set; }
    public bool IsManual { get; set; }
}

public class Template : Entity
{
    public string Name { get; set; } = "";
    public Guid SectorId { get; set; }
    public string? Description { get; set; }
    public string? PreviewImageUrl { get; set; }
    public string? DemoUrl { get; set; }
    public string? PortfolioUrl { get; set; }
    public string? SourcePath { get; set; }
    public string FeaturesJson { get; set; } = "[]";
    public string? Variant { get; set; }
    public bool IsActive { get; set; } = true;
    public bool IsSeed { get; set; }
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
    public Sector? Sector { get; set; }
}

public class TemplateMatch : Entity
{
    public Guid BusinessId { get; set; }
    public Guid? TemplateId { get; set; }
    public double MatchScore { get; set; }
    public string MatchReason { get; set; } = "";
    public TemplateMatchStatus Status { get; set; } = TemplateMatchStatus.Suggested;
    public string? ReviewedBy { get; set; }
    public DateTime? ReviewedAt { get; set; }
    public Template? Template { get; set; }
}

public class LeadScore : Entity
{
    public Guid BusinessId { get; set; }
    public int TotalScore { get; set; }
    public string ScoreVersion { get; set; } = "";
    /// <summary>JSON: [{ruleCode, points, explanation}]</summary>
    public string ExplanationJson { get; set; } = "[]";
    public bool SendingBlocked { get; set; }
    public DateTime EvaluatedAt { get; set; } = DateTime.UtcNow;
}

public class MessageDraft : Entity
{
    public Guid BusinessId { get; set; }
    public Guid? TemplateId { get; set; }
    public ContactChannel Channel { get; set; }
    public string? Subject { get; set; }
    public string Body { get; set; } = "";
    public string? DemoUrl { get; set; }
    public MessageStatus Status { get; set; } = MessageStatus.Draft;
    public string PromptVersion { get; set; } = "";
    public string ModelName { get; set; } = "";
    public string ClaimsJson { get; set; } = "[]";
    public string WarningsJson { get; set; } = "[]";
    public bool IsManual { get; set; }
    public string? BlockReasonsJson { get; set; }
    /// <summary>Onay anindaki govde; sonradan degisirse onay gecersiz olur.</summary>
    public string? ApprovedBody { get; set; }
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
    public string? ApprovedBy { get; set; }
    public DateTime? ApprovedAt { get; set; }
    public Business? Business { get; set; }
}

public class ConsentRecord : Entity
{
    public Guid BusinessId { get; set; }
    public ContactChannel Channel { get; set; }
    public ConsentStatus ConsentStatus { get; set; } = ConsentStatus.Unknown;
    public string? ConsentSource { get; set; }
    public string? EvidenceReference { get; set; }
    public LegalReviewStatus LegalBasisReviewStatus { get; set; } = LegalReviewStatus.NotReviewed;
    public string? IysStatus { get; set; }
    public DateTime? CapturedAt { get; set; }
    public DateTime? ReviewedAt { get; set; }
}

public class OutreachLog : Entity
{
    public Guid BusinessId { get; set; }
    public Guid MessageDraftId { get; set; }
    public ContactChannel Channel { get; set; }
    public MessageStatus Status { get; set; }
    public string IdempotencyKey { get; set; } = "";
    public string? ProviderMessageId { get; set; }
    public DateTime AttemptedAt { get; set; } = DateTime.UtcNow;
    public DateTime? SentAt { get; set; }
    public string? FailureCode { get; set; }
    public string? FailureMessage { get; set; }
}

public class SuppressionEntry : Entity
{
    public Guid BusinessId { get; set; }
    /// <summary>null = tum kanallar</summary>
    public ContactChannel? Channel { get; set; }
    public string Reason { get; set; } = "";
    public string CreatedBy { get; set; } = "";
}

public class AuditLog : Entity
{
    public string? UserId { get; set; }
    public string Action { get; set; } = "";
    public string EntityType { get; set; } = "";
    public string? EntityId { get; set; }
    public string? Result { get; set; }
    public string MetadataJson { get; set; } = "{}";
}

public class AdminUser : Entity
{
    public string Email { get; set; } = "";
    public string PasswordHash { get; set; } = "";
    public UserRole Role { get; set; } = UserRole.Admin;
    public bool IsActive { get; set; } = true;
}

public class ProviderUsage : Entity
{
    public string Provider { get; set; } = "";
    /// <summary>yyyy-MM</summary>
    public string Month { get; set; } = "";
    public int RequestCount { get; set; }
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
}

public class BrandSettings
{
    public int Id { get; set; } = 1;
    public string BrandName { get; set; } = "";
    public string Intro { get; set; } = "";
    public string ServicesJson { get; set; } = "[]";
    public string Tone { get; set; } = "kurumsal";
    public string Signature { get; set; } = "";
    public string? PortfolioUrl { get; set; }
    public string BannedPhrasesJson { get; set; } = "[]";
    public string? DefaultMessageTemplate { get; set; }
    public string ScoringWeightsJson { get; set; } = "{}";
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
}
