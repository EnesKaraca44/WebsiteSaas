using FluentValidation;
using LeadPlatform.Domain;
using Microsoft.EntityFrameworkCore;

namespace LeadPlatform.Application.Services;

public record NamedRef(Guid Id, string Name);
public record CreateCampaignRequest(string Name, List<Guid> CityIds, List<Guid> SectorIds, AnalysisProfile AnalysisProfile, int? MaxResultsPerCombination, string? Note);
public record CampaignDto(
    Guid Id, string Name, CampaignStatus Status, AnalysisProfile AnalysisProfile, int? MaxResultsPerCombination, string? Note,
    DateTime CreatedAt, DateTime? StartedAt, DateTime? CompletedAt, List<NamedRef> Cities, List<NamedRef> Sectors, string Provider);
public record JobCounts(int Total, int Pending, int Running, int Completed, int Failed, int Cancelled, int RetryScheduled);
public record JobIssue(string Type, Guid JobId, JobStatus Status, string? Code, string? Message, string? Context);
public record CampaignProgress(
    Guid CampaignId, CampaignStatus Status, JobCounts Discovery, JobCounts Analysis,
    int BusinessesFound, int ItemsFromProvider, int DuplicatesSkipped, double Percent, List<JobIssue> Issues);

public class CreateCampaignValidator : AbstractValidator<CreateCampaignRequest>
{
    public CreateCampaignValidator()
    {
        RuleFor(x => x.Name).NotEmpty().MaximumLength(150);
        RuleFor(x => x.CityIds).NotEmpty().WithMessage("En az bir sehir secin.");
        RuleFor(x => x.SectorIds).NotEmpty().WithMessage("En az bir sektor secin.");
        RuleFor(x => x.MaxResultsPerCombination).InclusiveBetween(1, 500).When(x => x.MaxResultsPerCombination.HasValue);
        RuleFor(x => x.Note).MaximumLength(1000);
        RuleFor(x => x.AnalysisProfile).IsInEnum();
    }
}

public class CampaignService(IAppDbContext db, ICurrentUser user, AuditLogger audit, IBusinessDiscoveryProvider provider, TimeProvider clock)
{
    private static readonly CreateCampaignValidator Validator = new();

    public async Task<CampaignDto> CreateAsync(CreateCampaignRequest r, CancellationToken ct)
    {
        Validator.EnsureValid(r);
        var cityIds = r.CityIds.Distinct().ToList();
        var sectorIds = r.SectorIds.Distinct().ToList();
        if (await db.Cities.CountAsync(c => cityIds.Contains(c.Id) && c.IsActive, ct) != cityIds.Count)
            throw new ValidationFailedException("cityIds", "Gecersiz veya pasif sehir secildi.");
        if (await db.Sectors.CountAsync(s => sectorIds.Contains(s.Id) && s.IsActive, ct) != sectorIds.Count)
            throw new ValidationFailedException("sectorIds", "Gecersiz veya pasif sektor secildi.");

        var c = new Campaign
        {
            Name = r.Name.Trim(), AnalysisProfile = r.AnalysisProfile, MaxResultsPerCombination = r.MaxResultsPerCombination,
            Note = r.Note, CreatedBy = user.UserId ?? "system",
            Cities = cityIds.Select(id => new CampaignCity { CityId = id }).ToList(),
            Sectors = sectorIds.Select(id => new CampaignSector { SectorId = id }).ToList()
        };
        db.Campaigns.Add(c);
        audit.Add("campaign.create", nameof(Campaign), c.Id, metadata: new { c.Name, cities = cityIds.Count, sectors = sectorIds.Count });
        await db.SaveChangesAsync(ct);
        return await GetAsync(c.Id, ct);
    }

    public async Task<CampaignDto> UpdateAsync(Guid id, CreateCampaignRequest r, CancellationToken ct)
    {
        Validator.EnsureValid(r);
        var c = await Load(id, ct);
        if (c.Status != CampaignStatus.Draft)
            throw new AppException("CAMPAIGN_NOT_EDITABLE", "Yalnizca taslak kampanyalar duzenlenebilir.", 409);
        var cityIds = r.CityIds.Distinct().ToList();
        var sectorIds = r.SectorIds.Distinct().ToList();
        if (await db.Cities.CountAsync(x => cityIds.Contains(x.Id) && x.IsActive, ct) != cityIds.Count)
            throw new ValidationFailedException("cityIds", "Gecersiz veya pasif sehir secildi.");
        if (await db.Sectors.CountAsync(x => sectorIds.Contains(x.Id) && x.IsActive, ct) != sectorIds.Count)
            throw new ValidationFailedException("sectorIds", "Gecersiz veya pasif sektor secildi.");

        c.Name = r.Name.Trim(); c.AnalysisProfile = r.AnalysisProfile;
        c.MaxResultsPerCombination = r.MaxResultsPerCombination; c.Note = r.Note;
        db.CampaignCities.RemoveRange(c.Cities);
        db.CampaignSectors.RemoveRange(c.Sectors);
        c.Cities = cityIds.Select(x => new CampaignCity { CampaignId = id, CityId = x }).ToList();
        c.Sectors = sectorIds.Select(x => new CampaignSector { CampaignId = id, SectorId = x }).ToList();
        audit.Add("campaign.update", nameof(Campaign), id);
        await db.SaveChangesAsync(ct);
        return await GetAsync(id, ct);
    }

    public async Task<List<CampaignDto>> ListAsync(CancellationToken ct)
    {
        var ids = await db.Campaigns.OrderByDescending(c => c.CreatedAt).Select(c => c.Id).ToListAsync(ct);
        var result = new List<CampaignDto>();
        foreach (var id in ids) result.Add(await GetAsync(id, ct));
        return result;
    }

    public async Task<CampaignDto> GetAsync(Guid id, CancellationToken ct)
    {
        var c = await db.Campaigns.AsNoTracking().Include(x => x.Cities).ThenInclude(x => x.City)
            .Include(x => x.Sectors).ThenInclude(x => x.Sector)
            .FirstOrDefaultAsync(x => x.Id == id, ct) ?? throw new NotFoundException("Kampanya", id);
        var jobProvider = await db.DiscoveryJobs.Where(j => j.CampaignId == id).Select(j => j.Provider).FirstOrDefaultAsync(ct) ?? provider.Name;
        return new(c.Id, c.Name, c.Status, c.AnalysisProfile, c.MaxResultsPerCombination, c.Note, c.CreatedAt, c.StartedAt, c.CompletedAt,
            c.Cities.Select(x => new NamedRef(x.CityId, x.City!.Name)).ToList(),
            c.Sectors.Select(x => new NamedRef(x.SectorId, x.Sector!.Name)).ToList(), jobProvider);
    }

    public async Task StartAsync(Guid id, CancellationToken ct)
    {
        var c = await Load(id, ct);
        if (c.Status != CampaignStatus.Draft)
            throw new AppException("INVALID_STATE", $"Kampanya {c.Status} durumunda baslatilamaz.", 409);

        foreach (var city in c.Cities)
            foreach (var sector in c.Sectors)
                db.DiscoveryJobs.Add(new DiscoveryJob
                {
                    CampaignId = id, CityId = city.CityId, SectorId = sector.SectorId, Provider = provider.Name
                });
        c.Status = CampaignStatus.Running;
        c.StartedAt = clock.GetUtcNow().UtcDateTime;
        audit.Add("campaign.start", nameof(Campaign), id, metadata: new { jobs = c.Cities.Count * c.Sectors.Count, provider = provider.Name });
        await db.SaveChangesAsync(ct);
    }

    public Task PauseAsync(Guid id, CancellationToken ct) => TransitionAsync(id, CampaignStatus.Running, CampaignStatus.Paused, "campaign.pause", ct);
    public Task ResumeAsync(Guid id, CancellationToken ct) => TransitionAsync(id, CampaignStatus.Paused, CampaignStatus.Running, "campaign.resume", ct);

    private async Task TransitionAsync(Guid id, CampaignStatus from, CampaignStatus to, string action, CancellationToken ct)
    {
        var c = await Load(id, ct);
        if (c.Status != from)
            throw new AppException("INVALID_STATE", $"Kampanya {c.Status} durumundan {to} durumuna gecemez.", 409);
        c.Status = to;
        audit.Add(action, nameof(Campaign), id);
        await db.SaveChangesAsync(ct);
    }

    public async Task CancelAsync(Guid id, CancellationToken ct)
    {
        var c = await Load(id, ct);
        if (c.Status is CampaignStatus.Completed or CampaignStatus.Cancelled or CampaignStatus.Failed)
            throw new AppException("INVALID_STATE", $"Kampanya {c.Status} durumunda iptal edilemez.", 409);
        c.Status = CampaignStatus.Cancelled;
        c.CompletedAt = clock.GetUtcNow().UtcDateTime;
        await db.DiscoveryJobs.Where(j => j.CampaignId == id && (j.Status == JobStatus.Pending || j.Status == JobStatus.RetryScheduled))
            .ExecuteUpdateAsync(s => s.SetProperty(j => j.Status, JobStatus.Cancelled), ct);
        await db.AnalysisJobs.Where(j => j.CampaignId == id && (j.Status == JobStatus.Pending || j.Status == JobStatus.RetryScheduled))
            .ExecuteUpdateAsync(s => s.SetProperty(j => j.Status, JobStatus.Cancelled), ct);
        audit.Add("campaign.cancel", nameof(Campaign), id);
        await db.SaveChangesAsync(ct);
    }

    public async Task<CampaignProgress> ProgressAsync(Guid id, CancellationToken ct)
    {
        var c = await db.Campaigns.AsNoTracking().FirstOrDefaultAsync(x => x.Id == id, ct) ?? throw new NotFoundException("Kampanya", id);
        var dj = await db.DiscoveryJobs.AsNoTracking().Where(j => j.CampaignId == id).ToListAsync(ct);
        var aj = await db.AnalysisJobs.AsNoTracking().Where(j => j.CampaignId == id).ToListAsync(ct);
        var found = await db.CampaignBusinesses.CountAsync(x => x.CampaignId == id, ct);

        var issues = new List<JobIssue>();
        foreach (var j in dj.Where(j => j.Status is JobStatus.Failed or JobStatus.RetryScheduled))
            issues.Add(new("discovery", j.Id, j.Status, j.ErrorCode, j.ErrorMessage, $"{j.CityId}/{j.SectorId}"));
        foreach (var j in aj.Where(j => j.Status is JobStatus.Failed or JobStatus.RetryScheduled))
            issues.Add(new("analysis", j.Id, j.Status, j.ErrorCode, j.ErrorMessage, j.BusinessId.ToString()));

        var total = dj.Count + aj.Count;
        var done = dj.Count(j => IsTerminal(j.Status)) + aj.Count(j => IsTerminal(j.Status));
        var percent = total == 0 ? 0 : Math.Round(100.0 * done / total, 1);
        return new(id, c.Status, Counts(dj.Select(j => j.Status)), Counts(aj.Select(j => j.Status)),
            found, dj.Sum(j => j.ItemsFound), dj.Sum(j => j.DuplicatesSkipped), percent, issues);
    }

    private static bool IsTerminal(JobStatus s) => s is JobStatus.Completed or JobStatus.Failed or JobStatus.Cancelled;

    private static JobCounts Counts(IEnumerable<JobStatus> statuses)
    {
        var l = statuses.ToList();
        int N(JobStatus s) => l.Count(x => x == s);
        return new(l.Count, N(JobStatus.Pending), N(JobStatus.Running), N(JobStatus.Completed), N(JobStatus.Failed), N(JobStatus.Cancelled), N(JobStatus.RetryScheduled));
    }

    /// <summary>Tum isler bittiyse kampanyayi tamamlar.</summary>
    public async Task TryCompleteAsync(Guid campaignId, CancellationToken ct)
    {
        var c = await db.Campaigns.FirstOrDefaultAsync(x => x.Id == campaignId, ct);
        if (c is null || c.Status != CampaignStatus.Running) return;
        var open = await db.DiscoveryJobs.AnyAsync(j => j.CampaignId == campaignId &&
                       (j.Status == JobStatus.Pending || j.Status == JobStatus.Running || j.Status == JobStatus.RetryScheduled), ct)
                   || await db.AnalysisJobs.AnyAsync(j => j.CampaignId == campaignId &&
                       (j.Status == JobStatus.Pending || j.Status == JobStatus.Running || j.Status == JobStatus.RetryScheduled), ct);
        if (open) return;
        var anyDiscoveryOk = await db.DiscoveryJobs.AnyAsync(j => j.CampaignId == campaignId && j.Status == JobStatus.Completed, ct);
        c.Status = anyDiscoveryOk ? CampaignStatus.Completed : CampaignStatus.Failed;
        c.CompletedAt = clock.GetUtcNow().UtcDateTime;
        audit.Add("campaign.complete", nameof(Campaign), campaignId, result: c.Status.ToString());
        await db.SaveChangesAsync(ct);
    }

    private async Task<Campaign> Load(Guid id, CancellationToken ct) =>
        await db.Campaigns.Include(c => c.Cities).Include(c => c.Sectors).FirstOrDefaultAsync(c => c.Id == id, ct)
        ?? throw new NotFoundException("Kampanya", id);
}
