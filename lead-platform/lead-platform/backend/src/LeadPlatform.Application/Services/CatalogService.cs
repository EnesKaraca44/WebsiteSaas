using FluentValidation;
using LeadPlatform.Domain;
using Microsoft.EntityFrameworkCore;

namespace LeadPlatform.Application.Services;

public record CityRequest(string Name, string? Region, bool IsActive = true);
public record SectorRequest(string Name, string? Description, List<string>? SearchKeywords, bool IsActive = true);
public record TemplateRequest(
    string Name, Guid SectorId, string? Description, string? PreviewImageUrl, string? DemoUrl, string? PortfolioUrl,
    List<string>? Features, string? Variant, bool IsActive = true);
public record SectorDto(Guid Id, string Name, string Slug, string? Description, List<string> SearchKeywords, bool IsActive, bool IsSeed);
public record CityDto(Guid Id, string Name, string CountryCode, string? Region, bool IsActive, bool IsSeed);
public record TemplateDto(
    Guid Id, string Name, Guid SectorId, string? SectorName, string? Description, string? PreviewImageUrl, string? DemoUrl,
    string? PortfolioUrl, string? SourcePath, List<string> Features, string? Variant, bool IsActive, bool IsSeed, DateTime CreatedAt, DateTime UpdatedAt);

public class CityValidator : AbstractValidator<CityRequest>
{
    public CityValidator() { RuleFor(x => x.Name).NotEmpty().MaximumLength(100); RuleFor(x => x.Region).MaximumLength(100); }
}

public class SectorValidator : AbstractValidator<SectorRequest>
{
    public SectorValidator()
    {
        RuleFor(x => x.Name).NotEmpty().MaximumLength(100);
        RuleFor(x => x.SearchKeywords).Must(k => k == null || k.All(s => !string.IsNullOrWhiteSpace(s) && s.Length <= 80))
            .WithMessage("Arama terimleri bos olamaz ve 80 karakteri asamaz.");
    }
}

public class TemplateValidator : AbstractValidator<TemplateRequest>
{
    public TemplateValidator()
    {
        RuleFor(x => x.Name).NotEmpty().MaximumLength(150);
        RuleFor(x => x.SectorId).NotEmpty();
        RuleFor(x => x.DemoUrl).Must(BeHttpUrl).WithMessage("Demo URL gecerli bir http/https adresi olmali.");
        RuleFor(x => x.PortfolioUrl).Must(BeHttpUrl).WithMessage("Portfoy URL gecerli bir http/https adresi olmali.");
        RuleFor(x => x.PreviewImageUrl).Must(BeHttpUrl).WithMessage("Gorsel URL gecerli bir http/https adresi olmali.");
    }

    private static bool BeHttpUrl(string? u) =>
        string.IsNullOrWhiteSpace(u) || (Uri.TryCreate(u, UriKind.Absolute, out var x) && (x.Scheme == "http" || x.Scheme == "https"));
}

public class CatalogService(IAppDbContext db, AuditLogger audit, TimeProvider clock)
{
    private static readonly CityValidator CityV = new();
    private static readonly SectorValidator SectorV = new();
    private static readonly TemplateValidator TemplateV = new();

    // ---- Cities ----
    public async Task<List<CityDto>> ListCitiesAsync(CancellationToken ct) =>
        await db.Cities.AsNoTracking().OrderBy(c => c.Name)
            .Select(c => new CityDto(c.Id, c.Name, c.CountryCode, c.Region, c.IsActive, c.IsSeed)).ToListAsync(ct);

    public async Task<CityDto> CreateCityAsync(CityRequest r, CancellationToken ct)
    {
        CityV.EnsureValid(r);
        var name = r.Name.Trim();
        if (await db.Cities.AnyAsync(c => c.Name == name, ct)) throw new AppException("DUPLICATE", "Bu sehir zaten var.", 409);
        var c = new City { Name = name, Region = r.Region, IsActive = r.IsActive };
        db.Cities.Add(c);
        audit.Add("city.create", nameof(City), c.Id, metadata: new { c.Name });
        await db.SaveChangesAsync(ct);
        return new(c.Id, c.Name, c.CountryCode, c.Region, c.IsActive, c.IsSeed);
    }

    public async Task<CityDto> UpdateCityAsync(Guid id, CityRequest r, CancellationToken ct)
    {
        CityV.EnsureValid(r);
        var c = await db.Cities.FirstOrDefaultAsync(x => x.Id == id, ct) ?? throw new NotFoundException("Sehir", id);
        c.Name = r.Name.Trim(); c.Region = r.Region; c.IsActive = r.IsActive;
        audit.Add("city.update", nameof(City), id);
        await db.SaveChangesAsync(ct);
        return new(c.Id, c.Name, c.CountryCode, c.Region, c.IsActive, c.IsSeed);
    }

    // ---- Sectors ----
    public async Task<List<SectorDto>> ListSectorsAsync(CancellationToken ct)
    {
        var rows = await db.Sectors.AsNoTracking().OrderBy(s => s.Name).ToListAsync(ct);
        return rows.Select(ToDto).ToList();
    }

    public async Task<SectorDto> CreateSectorAsync(SectorRequest r, CancellationToken ct)
    {
        SectorV.EnsureValid(r);
        var slug = TextNormalizer.Slugify(r.Name);
        if (await db.Sectors.AnyAsync(s => s.Slug == slug, ct)) throw new AppException("DUPLICATE", "Bu sektor zaten var.", 409);
        var s = new Sector { Name = r.Name.Trim(), Slug = slug, Description = r.Description, IsActive = r.IsActive, SearchKeywordsJson = Json.Serialize(r.SearchKeywords ?? new()) };
        db.Sectors.Add(s);
        audit.Add("sector.create", nameof(Sector), s.Id, metadata: new { s.Name });
        await db.SaveChangesAsync(ct);
        return ToDto(s);
    }

    public async Task<SectorDto> UpdateSectorAsync(Guid id, SectorRequest r, CancellationToken ct)
    {
        SectorV.EnsureValid(r);
        var s = await db.Sectors.FirstOrDefaultAsync(x => x.Id == id, ct) ?? throw new NotFoundException("Sektor", id);
        s.Name = r.Name.Trim(); s.Description = r.Description; s.IsActive = r.IsActive;
        s.SearchKeywordsJson = Json.Serialize(r.SearchKeywords ?? new());
        audit.Add("sector.update", nameof(Sector), id);
        await db.SaveChangesAsync(ct);
        return ToDto(s);
    }

    private static SectorDto ToDto(Sector s) => new(s.Id, s.Name, s.Slug, s.Description, Json.StringList(s.SearchKeywordsJson), s.IsActive, s.IsSeed);

    // ---- Templates ----
    public async Task<List<TemplateDto>> ListTemplatesAsync(Guid? sectorId, bool includeInactive, CancellationToken ct)
    {
        var q = db.Templates.AsNoTracking().Include(t => t.Sector).AsQueryable();
        if (sectorId.HasValue) q = q.Where(t => t.SectorId == sectorId);
        if (!includeInactive) q = q.Where(t => t.IsActive);
        var rows = await q.OrderBy(t => t.Sector!.Name).ThenBy(t => t.Name).ToListAsync(ct);
        return rows.Select(ToDto).ToList();
    }

    public async Task<TemplateDto> CreateTemplateAsync(TemplateRequest r, CancellationToken ct)
    {
        TemplateV.EnsureValid(r);
        if (!await db.Sectors.AnyAsync(s => s.Id == r.SectorId, ct)) throw new ValidationFailedException("sectorId", "Sektor bulunamadi.");
        var t = new Template();
        Apply(t, r);
        db.Templates.Add(t);
        audit.Add("template.create", nameof(Template), t.Id, metadata: new { t.Name });
        await db.SaveChangesAsync(ct);
        return ToDto(await db.Templates.Include(x => x.Sector).FirstAsync(x => x.Id == t.Id, ct));
    }

    public async Task<TemplateDto> UpdateTemplateAsync(Guid id, TemplateRequest r, CancellationToken ct)
    {
        TemplateV.EnsureValid(r);
        var t = await db.Templates.Include(x => x.Sector).FirstOrDefaultAsync(x => x.Id == id, ct) ?? throw new NotFoundException("Tasarim", id);
        if (!await db.Sectors.AnyAsync(s => s.Id == r.SectorId, ct)) throw new ValidationFailedException("sectorId", "Sektor bulunamadi.");
        Apply(t, r);
        t.UpdatedAt = clock.GetUtcNow().UtcDateTime;
        audit.Add("template.update", nameof(Template), id);
        await db.SaveChangesAsync(ct);
        return ToDto(await db.Templates.Include(x => x.Sector).FirstAsync(x => x.Id == id, ct));
    }

    /// <summary>Silme yerine pasife alir; gecmis eslesme ve taslaklar korunur.</summary>
    public async Task DeleteTemplateAsync(Guid id, CancellationToken ct)
    {
        var t = await db.Templates.FirstOrDefaultAsync(x => x.Id == id, ct) ?? throw new NotFoundException("Tasarim", id);
        t.IsActive = false;
        t.UpdatedAt = clock.GetUtcNow().UtcDateTime;
        audit.Add("template.deactivate", nameof(Template), id);
        await db.SaveChangesAsync(ct);
    }

    private static void Apply(Template t, TemplateRequest r)
    {
        t.Name = r.Name.Trim(); t.SectorId = r.SectorId; t.Description = r.Description;
        t.PreviewImageUrl = Blank(r.PreviewImageUrl); t.DemoUrl = Blank(r.DemoUrl); t.PortfolioUrl = Blank(r.PortfolioUrl);
        t.FeaturesJson = Json.Serialize(r.Features ?? new()); t.Variant = r.Variant; t.IsActive = r.IsActive;
    }

    private static string? Blank(string? s) => string.IsNullOrWhiteSpace(s) ? null : s.Trim();

    private static TemplateDto ToDto(Template t) => new(
        t.Id, t.Name, t.SectorId, t.Sector?.Name, t.Description, t.PreviewImageUrl, t.DemoUrl, t.PortfolioUrl, t.SourcePath,
        Json.StringList(t.FeaturesJson), t.Variant, t.IsActive, t.IsSeed, t.CreatedAt, t.UpdatedAt);
}
