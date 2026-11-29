using LeadPlatform.Application;
using LeadPlatform.Application.Services;
using LeadPlatform.Domain;
using LeadPlatform.Infrastructure.Persistence;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;

namespace LeadPlatform.Api;

public record LoginRequest(string Email, string Password);

public static class Endpoints
{
    public static void MapApi(this WebApplication app)
    {
        var v1 = app.MapGroup("/api/v1");

        // ---------------- Auth ----------------
        v1.MapPost("/auth/login", async (LoginRequest r, AppDbContext db, JwtTokenService jwt, AuditLogger audit, CancellationToken ct) =>
        {
            var email = (r.Email ?? "").Trim().ToLowerInvariant();
            var user = await db.AdminUsers.FirstOrDefaultAsync(u => u.Email == email && u.IsActive, ct);
            // Kullanici var/yok ayrimi sizmasin: ayni hata ve sabit sureye yakin dogrulama.
            var ok = user != null && PasswordHasher.Verify(r.Password ?? "", user.PasswordHash);
            if (!ok)
            {
                db.AuditLogs.Add(new AuditLog { UserId = email, Action = "auth.login", EntityType = "AdminUser", Result = "failed" });
                await db.SaveChangesAsync(ct);
                return Results.Problem(statusCode: 401, title: "E-posta veya parola hatali.", extensions: new Dictionary<string, object?> { ["code"] = "INVALID_CREDENTIALS" });
            }
            var (token, expires) = jwt.Create(user!.Email, user.Role.ToString());
            db.AuditLogs.Add(new AuditLog { UserId = user.Email, Action = "auth.login", EntityType = "AdminUser", EntityId = user.Id.ToString(), Result = "ok" });
            await db.SaveChangesAsync(ct);
            return Results.Ok(new { token, expiresAt = expires, email = user.Email, role = user.Role.ToString() });
        }).RequireRateLimiting("login").AllowAnonymous();

        var api = v1.MapGroup("").RequireAuthorization("Admin");

        api.MapGet("/auth/me", (ICurrentUser u) => Results.Ok(new { email = u.UserId }));

        // ---------------- Sistem / ayarlar ----------------
        api.MapGet("/system/info", async (IConfiguration c, IOptions<AppOptions> o, IBusinessDiscoveryProvider p, DashboardService d, CancellationToken ct) =>
            Results.Ok(new
            {
                outreachSendingEnabled = o.Value.OutreachSendingEnabled,
                discoveryProvider = p.Name, discoveryIsMock = p.IsMock,
                analyzerProvider = c["Analyzer:Provider"] ?? "mock",
                aiProvider = c["Llm:Provider"] ?? "mock",
                pilotCities = new[] { "Konya", "Adana", "Malatya" },
                usage = await d.UsageAsync(o, p.Name, ct)
            }));
        api.MapGet("/settings/brand", async (BrandService s, CancellationToken ct) => Results.Ok(ToBrandDto(await s.GetAsync(ct))));
        api.MapPut("/settings/brand", async (BrandSettingsRequest r, BrandService s, CancellationToken ct) => Results.Ok(ToBrandDto(await s.UpdateAsync(r, ct))));

        // ---------------- Katalog ----------------
        api.MapGet("/cities", (CatalogService s, CancellationToken ct) => s.ListCitiesAsync(ct));
        api.MapPost("/cities", async (CityRequest r, CatalogService s, CancellationToken ct) => Results.Created("/api/v1/cities", await s.CreateCityAsync(r, ct)));
        api.MapPut("/cities/{id:guid}", (Guid id, CityRequest r, CatalogService s, CancellationToken ct) => s.UpdateCityAsync(id, r, ct));
        api.MapGet("/sectors", (CatalogService s, CancellationToken ct) => s.ListSectorsAsync(ct));
        api.MapPost("/sectors", async (SectorRequest r, CatalogService s, CancellationToken ct) => Results.Created("/api/v1/sectors", await s.CreateSectorAsync(r, ct)));
        api.MapPut("/sectors/{id:guid}", (Guid id, SectorRequest r, CatalogService s, CancellationToken ct) => s.UpdateSectorAsync(id, r, ct));

        api.MapGet("/templates", (Guid? sectorId, bool? includeInactive, CatalogService s, CancellationToken ct) => s.ListTemplatesAsync(sectorId, includeInactive ?? false, ct));
        api.MapPost("/templates", async (TemplateRequest r, CatalogService s, CancellationToken ct) => Results.Created("/api/v1/templates", await s.CreateTemplateAsync(r, ct)));
        api.MapPut("/templates/{id:guid}", (Guid id, TemplateRequest r, CatalogService s, CancellationToken ct) => s.UpdateTemplateAsync(id, r, ct));
        api.MapDelete("/templates/{id:guid}", async (Guid id, CatalogService s, CancellationToken ct) => { await s.DeleteTemplateAsync(id, ct); return Results.NoContent(); });

        // ---------------- Kampanyalar ----------------
        api.MapPost("/campaigns", async (CreateCampaignRequest r, CampaignService s, CancellationToken ct) => Results.Created("/api/v1/campaigns", await s.CreateAsync(r, ct)));
        api.MapGet("/campaigns", (CampaignService s, CancellationToken ct) => s.ListAsync(ct));
        api.MapGet("/campaigns/{id:guid}", (Guid id, CampaignService s, CancellationToken ct) => s.GetAsync(id, ct));
        api.MapPut("/campaigns/{id:guid}", (Guid id, CreateCampaignRequest r, CampaignService s, CancellationToken ct) => s.UpdateAsync(id, r, ct));
        api.MapPost("/campaigns/{id:guid}/start", async (Guid id, CampaignService s, CancellationToken ct) => { await s.StartAsync(id, ct); return Results.Accepted(); });
        api.MapPost("/campaigns/{id:guid}/pause", async (Guid id, CampaignService s, CancellationToken ct) => { await s.PauseAsync(id, ct); return Results.NoContent(); });
        api.MapPost("/campaigns/{id:guid}/resume", async (Guid id, CampaignService s, CancellationToken ct) => { await s.ResumeAsync(id, ct); return Results.NoContent(); });
        api.MapPost("/campaigns/{id:guid}/cancel", async (Guid id, CampaignService s, CancellationToken ct) => { await s.CancelAsync(id, ct); return Results.NoContent(); });
        api.MapGet("/campaigns/{id:guid}/progress", (Guid id, CampaignService s, CancellationToken ct) => s.ProgressAsync(id, ct));
        api.MapGet("/campaigns/{id:guid}/results", (Guid id, [AsParameters] BusinessQuery q, BusinessService s, CancellationToken ct) =>
            s.ListAsync(q.ToFilter(id), ct));

        // ---------------- Isletmeler ----------------
        api.MapGet("/businesses", ([AsParameters] BusinessQuery q, BusinessService s, CancellationToken ct) => s.ListAsync(q.ToFilter(q.CampaignId), ct));
        api.MapGet("/businesses/{id:guid}", (Guid id, BusinessService s, CancellationToken ct) => s.GetAsync(id, ct));
        api.MapPatch("/businesses/{id:guid}", async (Guid id, PatchBusinessRequest r, BusinessService s, CancellationToken ct) => { await s.PatchAsync(id, r, ct); return Results.NoContent(); });
        api.MapPost("/businesses/{id:guid}/reanalyze", async (Guid id, BusinessService s, CancellationToken ct) => { await s.ReanalyzeAsync(id, ct); return Results.Accepted(); });
        api.MapGet("/businesses/{id:guid}/history", async (Guid id, AppDbContext db, CancellationToken ct) =>
        {
            var key = id.ToString();
            return Results.Ok(await db.AuditLogs.AsNoTracking().Where(a => a.EntityId == key).OrderByDescending(a => a.CreatedAt).Take(100)
                .Select(a => new HistoryDto(a.CreatedAt, a.Action, a.UserId, a.Result)).ToListAsync(ct));
        });
        api.MapPost("/businesses/{id:guid}/confirm-no-website", async (Guid id, ConfirmNoWebsiteRequest r, BusinessService s, CancellationToken ct) => { await s.ConfirmNoWebsiteAsync(id, r, ct); return Results.NoContent(); });
        api.MapPost("/businesses/{id:guid}/suppress", async (Guid id, SuppressRequest r, BusinessService s, CancellationToken ct) => { await s.SuppressAsync(id, r, ct); return Results.NoContent(); });
        api.MapPost("/businesses/{id:guid}/consent", async (Guid id, ConsentRequest r, BusinessService s, CancellationToken ct) => { await s.SetConsentAsync(id, r, ct); return Results.NoContent(); });
        api.MapPost("/businesses/{id:guid}/template-match", async (Guid id, TemplateSelectRequest r, BusinessService s, CancellationToken ct) => { await s.SelectTemplateAsync(id, r, ct); return Results.NoContent(); });
        api.MapGet("/website-analyses", (WebsiteStatus? status, int? page, int? pageSize, BusinessService s, CancellationToken ct) =>
            s.ListAnalysesAsync(status, page ?? 1, pageSize ?? 25, ct));
        api.MapGet("/duplicates", (BusinessService s, CancellationToken ct) => s.ListDuplicatesAsync(ct));
        api.MapPost("/duplicates/{id:guid}/resolve", async (Guid id, DuplicateResolveRequest r, BusinessService s, CancellationToken ct) => { await s.ResolveDuplicateAsync(id, r, ct); return Results.NoContent(); });

        // ---------------- Taslaklar / iletisim ----------------
        api.MapPost("/businesses/{id:guid}/drafts", async (Guid id, GenerateDraftRequest r, DraftService s, CancellationToken ct) => Results.Created($"/api/v1/businesses/{id}/drafts", await s.GenerateAsync(id, r, ct)));
        api.MapGet("/drafts", (MessageStatus? status, Guid? businessId, int? page, int? pageSize, DraftService s, CancellationToken ct) =>
            s.ListAsync(status, businessId, page ?? 1, pageSize ?? 25, ct));
        api.MapGet("/drafts/{id:guid}", (Guid id, DraftService s, CancellationToken ct) => s.GetAsync(id, ct));
        api.MapGet("/drafts/{id:guid}/compliance", (Guid id, DraftService s, CancellationToken ct) => s.ComplianceAsync(id, ct));
        api.MapPut("/drafts/{id:guid}", (Guid id, UpdateDraftRequest r, DraftService s, CancellationToken ct) => s.UpdateAsync(id, r, ct));
        api.MapPost("/drafts/{id:guid}/submit-review", (Guid id, DraftService s, CancellationToken ct) => s.SubmitReviewAsync(id, ct));
        api.MapPost("/drafts/{id:guid}/approve", (Guid id, ApproveDraftRequest r, DraftService s, CancellationToken ct) => s.ApproveAsync(id, r, ct));
        api.MapPost("/drafts/{id:guid}/reject", (Guid id, RejectDraftRequest r, DraftService s, CancellationToken ct) => s.RejectAsync(id, r, ct));

        api.MapPost("/outreach/{draftId:guid}/send", async (Guid draftId, HttpRequest req, OutreachService s, CancellationToken ct) =>
        {
            var result = await s.SendAsync(draftId, req.Headers["Idempotency-Key"].FirstOrDefault(), ct);
            return result.Status == MessageStatus.Blocked
                ? Results.Json(new { code = "SEND_BLOCKED", message = "Uygunluk kontrolu gecmedi; hicbir sey gonderilmedi.", log = result }, statusCode: 409)
                : Results.Ok(result);
        });
        api.MapGet("/outreach/logs", (int? page, int? pageSize, OutreachService s, CancellationToken ct) => s.ListAsync(page ?? 1, pageSize ?? 25, ct));
        api.MapGet("/suppression-list", (BusinessService s, CancellationToken ct) => s.ListSuppressionAsync(ct));

        // ---------------- Isler ----------------
        api.MapGet("/jobs/failed", async (AppDbContext db, CancellationToken ct) =>
        {
            var d = await db.DiscoveryJobs.AsNoTracking().Where(j => j.Status == JobStatus.Failed || j.Status == JobStatus.RetryScheduled)
                .OrderByDescending(j => j.CreatedAt).Take(100)
                .Select(j => new { type = "discovery", id = j.Id, campaignId = (Guid?)j.CampaignId, status = j.Status.ToString(), j.AttemptCount, j.ErrorCode, j.ErrorMessage, at = j.StartedAt }).ToListAsync(ct);
            var a = await db.AnalysisJobs.AsNoTracking().Where(j => j.Status == JobStatus.Failed || j.Status == JobStatus.RetryScheduled)
                .OrderByDescending(j => j.CreatedAt).Take(100)
                .Select(j => new { type = "analysis", id = j.Id, campaignId = j.CampaignId, status = j.Status.ToString(), j.AttemptCount, j.ErrorCode, j.ErrorMessage, at = j.StartedAt }).ToListAsync(ct);
            return Results.Ok(d.Concat(a).OrderByDescending(x => x.at));
        });
        api.MapPost("/jobs/{type}/{id:guid}/retry", async (string type, Guid id, JobQueue q, AuditLogger audit, AppDbContext db, CancellationToken ct) =>
        {
            if (type is not ("discovery" or "analysis")) return Results.NotFound();
            await q.RetryFailedAsync(type, id, ct);
            audit.Add("job.retry", type, id); await db.SaveChangesAsync(ct);
            return Results.NoContent();
        });

        // ---------------- Dashboard / audit ----------------
        api.MapGet("/dashboard/summary", (bool? includeMock, DashboardService s, CancellationToken ct) => s.SummaryAsync(includeMock ?? false, ct));
        api.MapGet("/dashboard/campaign-performance", (bool? includeMock, DashboardService s, CancellationToken ct) => s.CampaignPerformanceAsync(includeMock ?? false, ct));
        api.MapGet("/dashboard/lead-distribution", (bool? includeMock, DashboardService s, CancellationToken ct) => s.DistributionsAsync(includeMock ?? false, ct));
        api.MapGet("/audit-logs", async (int? page, int? pageSize, AppDbContext db, CancellationToken ct) =>
        {
            var p = Math.Max(1, page ?? 1); var sz = Math.Clamp(pageSize ?? 50, 1, 200);
            var q = db.AuditLogs.AsNoTracking();
            var total = await q.CountAsync(ct);
            var items = await q.OrderByDescending(a => a.CreatedAt).Skip((p - 1) * sz).Take(sz)
                .Select(a => new { a.Id, a.CreatedAt, a.UserId, a.Action, a.EntityType, a.EntityId, a.Result }).ToListAsync(ct);
            return Results.Ok(new { items, page = p, pageSize = sz, totalCount = total });
        });
    }

    private static object ToBrandDto(BrandSettings s) => new
    {
        s.BrandName, s.Intro, services = Json.StringList(s.ServicesJson), s.Tone, s.Signature, s.PortfolioUrl,
        bannedPhrases = Json.StringList(s.BannedPhrasesJson), s.DefaultMessageTemplate,
        scoringWeights = Json.Parse(s.ScoringWeightsJson, new ScoringWeights()), s.UpdatedAt
    };
}

/// <summary>Sorgu parametreleri (AsParameters). Enum alanlar string olarak gelir.</summary>
public record BusinessQuery(
    Guid? CityId, Guid? SectorId, WebsiteStatus? WebsiteStatus, int? ScoreMin, int? ScoreMax, Guid? CampaignId,
    string? ContactAvailability, ReviewStatus? ReviewStatus, string? DataSource, string? Search, int? Page, int? PageSize, string? Sort)
{
    public BusinessFilter ToFilter(Guid? campaignId) => new(CityId, SectorId, WebsiteStatus, ScoreMin, ScoreMax, campaignId,
        ContactAvailability, ReviewStatus, DataSource, Search, Page ?? 1, PageSize ?? 25, Sort);
}
