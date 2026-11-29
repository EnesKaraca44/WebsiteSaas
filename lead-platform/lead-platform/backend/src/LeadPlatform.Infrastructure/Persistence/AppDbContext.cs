using LeadPlatform.Application;
using LeadPlatform.Domain;
using Microsoft.EntityFrameworkCore;

namespace LeadPlatform.Infrastructure.Persistence;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options), IAppDbContext
{
    public DbSet<City> Cities => Set<City>();
    public DbSet<Sector> Sectors => Set<Sector>();
    public DbSet<Campaign> Campaigns => Set<Campaign>();
    public DbSet<CampaignCity> CampaignCities => Set<CampaignCity>();
    public DbSet<CampaignSector> CampaignSectors => Set<CampaignSector>();
    public DbSet<CampaignBusiness> CampaignBusinesses => Set<CampaignBusiness>();
    public DbSet<DiscoveryJob> DiscoveryJobs => Set<DiscoveryJob>();
    public DbSet<AnalysisJob> AnalysisJobs => Set<AnalysisJob>();
    public DbSet<Business> Businesses => Set<Business>();
    public DbSet<BusinessContact> BusinessContacts => Set<BusinessContact>();
    public DbSet<DuplicateCandidate> DuplicateCandidates => Set<DuplicateCandidate>();
    public DbSet<WebsiteAnalysis> WebsiteAnalyses => Set<WebsiteAnalysis>();
    public DbSet<Template> Templates => Set<Template>();
    public DbSet<TemplateMatch> TemplateMatches => Set<TemplateMatch>();
    public DbSet<LeadScore> LeadScores => Set<LeadScore>();
    public DbSet<MessageDraft> MessageDrafts => Set<MessageDraft>();
    public DbSet<ConsentRecord> ConsentRecords => Set<ConsentRecord>();
    public DbSet<OutreachLog> OutreachLogs => Set<OutreachLog>();
    public DbSet<SuppressionEntry> SuppressionList => Set<SuppressionEntry>();
    public DbSet<AuditLog> AuditLogs => Set<AuditLog>();
    public DbSet<AdminUser> AdminUsers => Set<AdminUser>();
    public DbSet<ProviderUsage> ProviderUsages => Set<ProviderUsage>();
    public DbSet<BrandSettings> BrandSettings => Set<BrandSettings>();

    protected override void OnModelCreating(ModelBuilder m)
    {
        var isNpgsql = Database.ProviderName?.Contains("Npgsql") == true;
        // Migration uretimi (design-time) Npgsql ile yapilir; testlerde SQLite JSON'u metin olarak tutar.
        void Json(Microsoft.EntityFrameworkCore.Metadata.Builders.PropertyBuilder<string> p, string def)
        {
            p.HasDefaultValue(def);
            if (isNpgsql) p.HasColumnType("jsonb");
        }

        m.Entity<City>(e => { e.HasIndex(x => x.Name).IsUnique(); e.Property(x => x.Name).HasMaxLength(100); });
        m.Entity<Sector>(e =>
        {
            e.HasIndex(x => x.Slug).IsUnique(); e.Property(x => x.Name).HasMaxLength(100);
            Json(e.Property(x => x.SearchKeywordsJson), "[]");
        });

        m.Entity<Campaign>(e =>
        {
            e.Property(x => x.Name).HasMaxLength(150);
            e.Property(x => x.Status).HasConversion<string>().HasMaxLength(20);
            e.Property(x => x.AnalysisProfile).HasConversion<string>().HasMaxLength(20);
            e.HasIndex(x => x.Status); e.HasIndex(x => x.CreatedAt);
            e.HasMany(x => x.Cities).WithOne().HasForeignKey(x => x.CampaignId).OnDelete(DeleteBehavior.Cascade);
            e.HasMany(x => x.Sectors).WithOne().HasForeignKey(x => x.CampaignId).OnDelete(DeleteBehavior.Cascade);
        });
        m.Entity<CampaignCity>(e => { e.HasKey(x => new { x.CampaignId, x.CityId }); e.HasOne(x => x.City).WithMany().HasForeignKey(x => x.CityId); });
        m.Entity<CampaignSector>(e => { e.HasKey(x => new { x.CampaignId, x.SectorId }); e.HasOne(x => x.Sector).WithMany().HasForeignKey(x => x.SectorId); });
        m.Entity<CampaignBusiness>(e =>
        {
            e.HasKey(x => new { x.CampaignId, x.BusinessId });
            e.HasOne<Campaign>().WithMany().HasForeignKey(x => x.CampaignId).OnDelete(DeleteBehavior.Cascade);
            e.HasOne<Business>().WithMany().HasForeignKey(x => x.BusinessId).OnDelete(DeleteBehavior.Cascade);
            e.HasIndex(x => x.BusinessId);
        });

        m.Entity<DiscoveryJob>(e =>
        {
            e.Property(x => x.Status).HasConversion<string>().HasMaxLength(20);
            e.HasIndex(x => new { x.Status, x.NextAttemptAt }); e.HasIndex(x => x.CampaignId);
            e.HasOne<Campaign>().WithMany().HasForeignKey(x => x.CampaignId).OnDelete(DeleteBehavior.Cascade);
            e.HasOne<City>().WithMany().HasForeignKey(x => x.CityId);
            e.HasOne<Sector>().WithMany().HasForeignKey(x => x.SectorId);
        });
        m.Entity<AnalysisJob>(e =>
        {
            e.Property(x => x.Status).HasConversion<string>().HasMaxLength(20);
            e.Property(x => x.Profile).HasConversion<string>().HasMaxLength(20);
            e.HasIndex(x => new { x.Status, x.NextAttemptAt }); e.HasIndex(x => x.CampaignId); e.HasIndex(x => x.BusinessId);
            e.HasOne<Business>().WithMany().HasForeignKey(x => x.BusinessId).OnDelete(DeleteBehavior.Cascade);
        });

        m.Entity<Business>(e =>
        {
            e.Property(x => x.Provider).HasMaxLength(40);
            e.Property(x => x.ProviderPlaceId).HasMaxLength(200);
            e.Property(x => x.Name).HasMaxLength(250);
            e.Property(x => x.NormalizedName).HasMaxLength(250);
            e.Property(x => x.WebsiteStatus).HasConversion<string>().HasMaxLength(20);
            e.Property(x => x.WebsiteKind).HasConversion<string>().HasMaxLength(20);
            e.Property(x => x.ReviewStatus).HasConversion<string>().HasMaxLength(20);
            e.HasIndex(x => new { x.Provider, x.ProviderPlaceId }).IsUnique();
            e.HasIndex(x => x.CityId); e.HasIndex(x => x.SectorId); e.HasIndex(x => x.WebsiteStatus);
            e.HasIndex(x => x.CreatedAt); e.HasIndex(x => x.NormalizedPhone); e.HasIndex(x => x.WebsiteDomain);
            e.HasIndex(x => x.NormalizedName); e.HasIndex(x => x.CurrentScore);
            e.HasOne(x => x.City).WithMany().HasForeignKey(x => x.CityId);
            e.HasOne(x => x.Sector).WithMany().HasForeignKey(x => x.SectorId);
        });
        m.Entity<BusinessContact>(e =>
        {
            e.Property(x => x.Channel).HasConversion<string>().HasMaxLength(20);
            e.HasIndex(x => x.BusinessId);
            e.HasOne<Business>().WithMany().HasForeignKey(x => x.BusinessId).OnDelete(DeleteBehavior.Cascade);
        });
        m.Entity<DuplicateCandidate>(e =>
        {
            e.Property(x => x.Status).HasConversion<string>().HasMaxLength(20);
            e.HasIndex(x => x.Status);
            e.HasOne<Business>().WithMany().HasForeignKey(x => x.BusinessId).OnDelete(DeleteBehavior.Cascade);
            e.HasOne<Business>().WithMany().HasForeignKey(x => x.OtherBusinessId).OnDelete(DeleteBehavior.Restrict);
        });
        m.Entity<WebsiteAnalysis>(e =>
        {
            e.Property(x => x.Status).HasConversion<string>().HasMaxLength(20);
            Json(e.Property(x => x.WarningsJson), "[]"); Json(e.Property(x => x.EvidenceJson), "{}");
            e.HasIndex(x => new { x.BusinessId, x.CheckedAt });
            e.HasOne<Business>().WithMany().HasForeignKey(x => x.BusinessId).OnDelete(DeleteBehavior.Cascade);
        });
        m.Entity<Template>(e =>
        {
            Json(e.Property(x => x.FeaturesJson), "[]");
            e.HasIndex(x => x.SectorId);
            e.HasOne(x => x.Sector).WithMany().HasForeignKey(x => x.SectorId);
        });
        m.Entity<TemplateMatch>(e =>
        {
            e.Property(x => x.Status).HasConversion<string>().HasMaxLength(20);
            e.HasIndex(x => x.BusinessId);
            e.HasOne<Business>().WithMany().HasForeignKey(x => x.BusinessId).OnDelete(DeleteBehavior.Cascade);
            e.HasOne(x => x.Template).WithMany().HasForeignKey(x => x.TemplateId);
        });
        m.Entity<LeadScore>(e =>
        {
            Json(e.Property(x => x.ExplanationJson), "[]");
            e.HasIndex(x => new { x.BusinessId, x.EvaluatedAt });
            e.HasOne<Business>().WithMany().HasForeignKey(x => x.BusinessId).OnDelete(DeleteBehavior.Cascade);
        });
        m.Entity<MessageDraft>(e =>
        {
            e.Property(x => x.Status).HasConversion<string>().HasMaxLength(20);
            e.Property(x => x.Channel).HasConversion<string>().HasMaxLength(20);
            Json(e.Property(x => x.ClaimsJson), "[]"); Json(e.Property(x => x.WarningsJson), "[]");
            e.HasIndex(x => x.Status); e.HasIndex(x => x.BusinessId);
            e.HasOne(x => x.Business).WithMany().HasForeignKey(x => x.BusinessId).OnDelete(DeleteBehavior.Cascade);
        });
        m.Entity<ConsentRecord>(e =>
        {
            e.Property(x => x.Channel).HasConversion<string>().HasMaxLength(20);
            e.Property(x => x.ConsentStatus).HasConversion<string>().HasMaxLength(20);
            e.Property(x => x.LegalBasisReviewStatus).HasConversion<string>().HasMaxLength(20);
            e.HasIndex(x => x.BusinessId);
            e.HasOne<Business>().WithMany().HasForeignKey(x => x.BusinessId).OnDelete(DeleteBehavior.Cascade);
        });
        m.Entity<OutreachLog>(e =>
        {
            e.Property(x => x.Status).HasConversion<string>().HasMaxLength(20);
            e.Property(x => x.Channel).HasConversion<string>().HasMaxLength(20);
            e.Property(x => x.IdempotencyKey).HasMaxLength(200);
            e.HasIndex(x => x.IdempotencyKey).IsUnique();
            e.HasIndex(x => x.MessageDraftId);
            e.HasOne<Business>().WithMany().HasForeignKey(x => x.BusinessId).OnDelete(DeleteBehavior.Cascade);
        });
        m.Entity<SuppressionEntry>(e =>
        {
            e.ToTable("SuppressionList");
            e.Property(x => x.Channel).HasConversion<string>().HasMaxLength(20);
            e.HasIndex(x => x.BusinessId);
            e.HasOne<Business>().WithMany().HasForeignKey(x => x.BusinessId).OnDelete(DeleteBehavior.Restrict);
        });
        m.Entity<AuditLog>(e =>
        {
            Json(e.Property(x => x.MetadataJson), "{}");
            e.HasIndex(x => x.EntityId); e.HasIndex(x => x.CreatedAt);
        });
        m.Entity<AdminUser>(e =>
        {
            e.Property(x => x.Role).HasConversion<string>().HasMaxLength(20);
            e.HasIndex(x => x.Email).IsUnique(); e.Property(x => x.Email).HasMaxLength(200);
        });
        m.Entity<ProviderUsage>(e => e.HasIndex(x => new { x.Provider, x.Month }).IsUnique());
        m.Entity<BrandSettings>(e =>
        {
            e.HasKey(x => x.Id); e.Property(x => x.Id).ValueGeneratedNever();
            Json(e.Property(x => x.ServicesJson), "[]"); Json(e.Property(x => x.BannedPhrasesJson), "[]");
            Json(e.Property(x => x.ScoringWeightsJson), "{}");
        });
    }
}
