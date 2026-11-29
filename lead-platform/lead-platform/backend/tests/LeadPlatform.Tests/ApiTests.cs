using System.Net;
using System.Net.Http.Json;
using System.Text.Json;
using LeadPlatform.Application;
using LeadPlatform.Application.Services;
using LeadPlatform.Domain;
using Microsoft.EntityFrameworkCore;

namespace LeadPlatform.Tests;

public class ApiSecurityTests : IClassFixture<TestFactory>
{
    private readonly TestFactory _f;
    public ApiSecurityTests(TestFactory f) => _f = f;

    [Theory]
    [InlineData("/health/live")]
    [InlineData("/health/ready")]
    public async Task Health_endpoints_are_public_and_healthy(string url)
    {
        var r = await _f.CreateClient().GetAsync(url);
        Assert.Equal(HttpStatusCode.OK, r.StatusCode);
    }

    [Theory]
    [InlineData("/api/v1/campaigns")]
    [InlineData("/api/v1/businesses")]
    [InlineData("/api/v1/dashboard/summary")]
    [InlineData("/api/v1/drafts")]
    [InlineData("/api/v1/suppression-list")]
    [InlineData("/api/v1/audit-logs")]
    public async Task Api_requires_authentication(string url)
    {
        var r = await _f.CreateClient().GetAsync(url);
        Assert.Equal(HttpStatusCode.Unauthorized, r.StatusCode);
    }

    [Fact]
    public async Task Garbage_token_is_rejected()
    {
        var c = _f.CreateClient();
        c.DefaultRequestHeaders.Authorization = new("Bearer", "not.a.jwt");
        Assert.Equal(HttpStatusCode.Unauthorized, (await c.GetAsync("/api/v1/campaigns")).StatusCode);
    }

    [Fact]
    public async Task Wrong_password_and_unknown_user_get_same_generic_error()
    {
        var c = _f.CreateClient();
        var a = await c.PostAsJsonAsync("/api/v1/auth/login", new { email = TestFactory.AdminEmail, password = "yanlis" });
        var b = await c.PostAsJsonAsync("/api/v1/auth/login", new { email = "yok@test.local", password = "yanlis" });
        Assert.Equal(HttpStatusCode.Unauthorized, a.StatusCode);
        Assert.Equal(HttpStatusCode.Unauthorized, b.StatusCode);
        Assert.Equal((await ApiClient.JsonOf(a)).GetProperty("title").GetString(), (await ApiClient.JsonOf(b)).GetProperty("title").GetString());
    }

    [Fact]
    public async Task Login_then_me_works_and_failed_login_is_audited()
    {
        var api = await _f.LoginAsync();
        var me = await api.GetAsync<JsonElement>("/api/v1/auth/me");
        Assert.Equal(TestFactory.AdminEmail, me.GetProperty("email").GetString());
        await _f.CreateClient().PostAsJsonAsync("/api/v1/auth/login", new { email = TestFactory.AdminEmail, password = "x" });
        await _f.WithDbAsync(async db => Assert.True(await db.AuditLogs.AnyAsync(a => a.Action == "auth.login" && a.Result == "failed")));
    }

    [Fact]
    public async Task Responses_carry_correlation_id_and_security_headers()
    {
        var r = await _f.CreateClient().GetAsync("/health/live");
        Assert.True(r.Headers.Contains("X-Correlation-ID"));
        Assert.Equal("nosniff", r.Headers.GetValues("X-Content-Type-Options").Single());
        var req = new HttpRequestMessage(HttpMethod.Get, "/health/live");
        req.Headers.Add("X-Correlation-ID", "abc-123");
        Assert.Equal("abc-123", (await _f.CreateClient().SendAsync(req)).Headers.GetValues("X-Correlation-ID").Single());
    }

    [Fact]
    public async Task Server_errors_do_not_leak_details()
    {
        var api = await _f.LoginAsync();
        var r = await api.Http.GetAsync("/api/v1/businesses/00000000-0000-0000-0000-000000000000");
        Assert.Equal(HttpStatusCode.NotFound, r.StatusCode);
        var body = await r.Content.ReadAsStringAsync();
        Assert.DoesNotContain("Exception", body);
        Assert.DoesNotContain("   at ", body);
    }
}

public class LoginRateLimitTests : IClassFixture<LoginRateLimitTests.Factory>
{
    public class Factory : TestFactory { public Factory() : base(new() { ["RateLimit:LoginPerMinute"] = "3" }) { } }
    private readonly Factory _f;
    public LoginRateLimitTests(Factory f) => _f = f;

    [Fact]
    public async Task Brute_force_login_is_throttled()
    {
        var c = _f.CreateClient();
        var codes = new List<HttpStatusCode>();
        for (var i = 0; i < 5; i++)
            codes.Add((await c.PostAsJsonAsync("/api/v1/auth/login", new { email = TestFactory.AdminEmail, password = "bad" })).StatusCode);
        Assert.Equal(HttpStatusCode.TooManyRequests, codes[^1]);
        Assert.Equal(3, codes.Count(x => x == HttpStatusCode.Unauthorized));
    }
}

public class CatalogAndCampaignApiTests : IClassFixture<TestFactory>
{
    private readonly TestFactory _f;
    public CatalogAndCampaignApiTests(TestFactory f) => _f = f;

    [Fact]
    public async Task Pilot_cities_and_template_catalog_are_seeded()
    {
        var api = await _f.LoginAsync();
        var cities = await api.GetAsync<List<CityDto>>("/api/v1/cities");
        Assert.Equal(new[] { "Adana", "Konya", "Malatya" }, cities.Where(c => c.IsSeed).Select(c => c.Name).OrderBy(x => x));
        var templates = (await api.GetAsync<List<TemplateDto>>("/api/v1/templates")).Where(t => t.IsSeed).ToList();
        Assert.Equal(17, templates.Count);
        Assert.All(templates, t => Assert.Null(t.DemoUrl)); // yayinlanmis adres uydurulmaz
    }

    [Fact]
    public async Task City_and_sector_can_be_added_but_not_duplicated()
    {
        var api = await _f.LoginAsync();
        var ok = await api.PostAsync("/api/v1/cities", new { name = "Karaman", region = "İç Anadolu" });
        Assert.Equal(HttpStatusCode.Created, ok.StatusCode);
        var dup = await api.PostAsync("/api/v1/cities", new { name = "Karaman" });
        Assert.Equal(HttpStatusCode.Conflict, dup.StatusCode);
        var bad = await api.PostAsync("/api/v1/sectors", new { name = "" });
        Assert.Equal(HttpStatusCode.BadRequest, bad.StatusCode);
        var sector = await api.PostAsync("/api/v1/sectors", new { name = "Veteriner", searchKeywords = new[] { "veteriner kliniği" } });
        Assert.Equal(HttpStatusCode.Created, sector.StatusCode);
    }

    [Fact]
    public async Task Campaign_validation_rejects_missing_or_unknown_cities_and_sectors()
    {
        var api = await _f.LoginAsync();
        var sectors = await api.GetAsync<List<SectorDto>>("/api/v1/sectors");
        var cities = await api.GetAsync<List<CityDto>>("/api/v1/cities");

        var none = await api.PostAsync("/api/v1/campaigns", new { name = "x", cityIds = new Guid[0], sectorIds = new[] { sectors[0].Id }, analysisProfile = "Basic" });
        Assert.Equal(HttpStatusCode.BadRequest, none.StatusCode);
        Assert.True((await ApiClient.JsonOf(none)).GetProperty("errors").TryGetProperty("CityIds", out _));

        var unknown = await api.PostAsync("/api/v1/campaigns", new { name = "x", cityIds = new[] { Guid.NewGuid() }, sectorIds = new[] { sectors[0].Id }, analysisProfile = "Basic" });
        Assert.Equal(HttpStatusCode.BadRequest, unknown.StatusCode);

        var noName = await api.PostAsync("/api/v1/campaigns", new { name = "", cityIds = new[] { cities[0].Id }, sectorIds = new[] { sectors[0].Id }, analysisProfile = "Basic" });
        Assert.Equal(HttpStatusCode.BadRequest, noName.StatusCode);

        var badMax = await api.PostAsync("/api/v1/campaigns", new { name = "x", cityIds = new[] { cities[0].Id }, sectorIds = new[] { sectors[0].Id }, analysisProfile = "Basic", maxResultsPerCombination = 0 });
        Assert.Equal(HttpStatusCode.BadRequest, badMax.StatusCode);
    }

    [Fact]
    public async Task Campaign_lifecycle_rules_are_enforced()
    {
        var api = await _f.LoginAsync();
        var sectors = await api.GetAsync<List<SectorDto>>("/api/v1/sectors");
        var cities = await api.GetAsync<List<CityDto>>("/api/v1/cities");
        var c = await api.PostOkAsync<CampaignDto>("/api/v1/campaigns",
            new { name = "Yasam dongusu", cityIds = new[] { cities[0].Id }, sectorIds = new[] { sectors[0].Id }, analysisProfile = "Basic" });
        Assert.Equal(CampaignStatus.Draft, c.Status);

        // Taslakta henuz dis kaynaga istek atilmaz, is olusmaz.
        await _f.WithDbAsync(async db => Assert.Equal(0, await db.DiscoveryJobs.CountAsync(j => j.CampaignId == c.Id)));
        Assert.Equal(HttpStatusCode.Conflict, (await api.PostAsync($"/api/v1/campaigns/{c.Id}/pause")).StatusCode);
        Assert.Equal(HttpStatusCode.Conflict, (await api.PostAsync($"/api/v1/campaigns/{c.Id}/resume")).StatusCode);

        var upd = await api.PutAsync($"/api/v1/campaigns/{c.Id}", new { name = "Yeni ad", cityIds = new[] { cities[0].Id, cities[1].Id }, sectorIds = new[] { sectors[0].Id }, analysisProfile = "Standard" });
        upd.EnsureSuccessStatusCode();

        Assert.Equal(HttpStatusCode.Accepted, (await api.PostAsync($"/api/v1/campaigns/{c.Id}/start")).StatusCode);
        Assert.Equal(HttpStatusCode.Conflict, (await api.PostAsync($"/api/v1/campaigns/{c.Id}/start")).StatusCode);
        Assert.Equal(HttpStatusCode.Conflict, (await api.PutAsync($"/api/v1/campaigns/{c.Id}", new { name = "x", cityIds = new[] { cities[0].Id }, sectorIds = new[] { sectors[0].Id }, analysisProfile = "Basic" })).StatusCode);
        await _f.WithDbAsync(async db => Assert.Equal(2, await db.DiscoveryJobs.CountAsync(j => j.CampaignId == c.Id))); // 2 sehir x 1 sektor

        Assert.Equal(HttpStatusCode.NoContent, (await api.PostAsync($"/api/v1/campaigns/{c.Id}/cancel")).StatusCode);
        Assert.Equal(HttpStatusCode.Conflict, (await api.PostAsync($"/api/v1/campaigns/{c.Id}/cancel")).StatusCode);
    }

    [Fact]
    public async Task Template_crud_validates_urls_and_soft_deletes()
    {
        var api = await _f.LoginAsync();
        var sector = (await api.GetAsync<List<SectorDto>>("/api/v1/sectors")).First();
        var bad = await api.PostAsync("/api/v1/templates", new { name = "T", sectorId = sector.Id, demoUrl = "javascript:alert(1)" });
        Assert.Equal(HttpStatusCode.BadRequest, bad.StatusCode);

        var created = await api.PostOkAsync<TemplateDto>("/api/v1/templates", new { name = "Gercek Demo", sectorId = sector.Id, demoUrl = "https://demo.example.com/x", features = new[] { "hizli" } });
        Assert.Equal("https://demo.example.com/x", created.DemoUrl);

        Assert.Equal(HttpStatusCode.NoContent, (await api.Http.DeleteAsync($"/api/v1/templates/{created.Id}")).StatusCode);
        var active = await api.GetAsync<List<TemplateDto>>("/api/v1/templates");
        Assert.DoesNotContain(active, t => t.Id == created.Id);
        var all = await api.GetAsync<List<TemplateDto>>("/api/v1/templates?includeInactive=true");
        Assert.Contains(all, t => t.Id == created.Id && !t.IsActive);
    }

    [Fact]
    public async Task System_info_reports_sending_disabled_by_default_and_pilot_cities()
    {
        var api = await _f.LoginAsync();
        var info = await api.GetAsync<JsonElement>("/api/v1/system/info");
        Assert.False(info.GetProperty("outreachSendingEnabled").GetBoolean());
        Assert.True(info.GetProperty("discoveryIsMock").GetBoolean());
        Assert.Equal(3, info.GetProperty("pilotCities").GetArrayLength());
    }
}

/// <summary>Uctan uca: mock saglayici + mock analizci + arka plan isleri + panel API'si.</summary>
public class EndToEndResearchTests : IClassFixture<TestFactory>
{
    private readonly TestFactory _f;
    public EndToEndResearchTests(TestFactory f) => _f = f;

    [Fact]
    public async Task Full_research_to_blocked_outreach_flow()
    {
        var api = await _f.LoginAsync();

        // 1) Iki sehir x iki sektor kampanyasi
        var cities = (await api.GetAsync<List<CityDto>>("/api/v1/cities")).Where(c => c.Name is "Konya" or "Adana").ToList();
        var sectors = (await api.GetAsync<List<SectorDto>>("/api/v1/sectors")).Where(s => s.Slug is "dis-klinigi" or "otel").ToList();
        Assert.Equal(2, cities.Count); Assert.Equal(2, sectors.Count);
        var campaign = await api.PostOkAsync<CampaignDto>("/api/v1/campaigns", new
        {
            name = "Pilot E2E", cityIds = cities.Select(c => c.Id), sectorIds = sectors.Select(s => s.Id), analysisProfile = "Standard"
        });
        await api.PostNoContentAsync($"/api/v1/campaigns/{campaign.Id}/start");

        // 2) Arka plan isleri bitene kadar bekle
        var progress = await api.WaitForAsync(() => api.GetAsync<CampaignProgress>($"/api/v1/campaigns/{campaign.Id}/progress"),
            p => p.Status is CampaignStatus.Completed or CampaignStatus.Failed, 120);
        Assert.Equal(CampaignStatus.Completed, progress.Status);
        Assert.Equal(4, progress.Discovery.Completed);
        Assert.Equal(0, progress.Discovery.Failed);
        Assert.Equal(100, progress.Percent);
        Assert.Empty(progress.Issues);
        Assert.True(progress.DuplicatesSkipped >= 4);

        // 3) Mukerrerler temizlendi: kombinasyon basina 25 kayit - 1 otomatik mukerrer = 24
        var all = await api.GetAsync<PagedResult<BusinessListItem>>($"/api/v1/campaigns/{campaign.Id}/results?pageSize=200");
        Assert.Equal(96, all.TotalCount);
        Assert.Equal(96, all.Items.Select(b => b.Id).Distinct().Count());
        Assert.All(all.Items, b => Assert.True(b.IsMock)); // mock veri her yerde etiketli
        Assert.All(all.Items, b => Assert.NotNull(b.CityName));
        Assert.Equal(new[] { "Adana", "Konya" }, all.Items.Select(b => b.CityName!).Distinct().OrderBy(x => x));

        // Belirsiz eslesmeler otomatik birlestirilmedi, inceleme kuyrugunda
        var dups = await api.GetAsync<List<DuplicateDto>>("/api/v1/duplicates");
        Assert.True(dups.Count >= 4);

        // 4) Web sitesi durumlari kanita dayali; belirsizlik korundu
        var byStatus = all.Items.GroupBy(b => b.WebsiteStatus).ToDictionary(g => g.Key, g => g.Count());
        Assert.True(byStatus.GetValueOrDefault(WebsiteStatus.Active) > 0);
        Assert.True(byStatus.GetValueOrDefault(WebsiteStatus.Inaccessible) > 0);
        Assert.True(byStatus.GetValueOrDefault(WebsiteStatus.Unverified) > 0);
        Assert.Equal(0, byStatus.GetValueOrDefault(WebsiteStatus.Pending));
        Assert.Equal(0, byStatus.GetValueOrDefault(WebsiteStatus.NotFound)); // tek gozlemle "site yok" denmez
        // Kaynakta website alani bos olanlar NotFound degil Unverified
        Assert.All(all.Items.Where(b => b.WebsiteKind == WebsiteKind.None), b => Assert.Equal(WebsiteStatus.Unverified, b.WebsiteStatus));
        Assert.Contains(all.Items, b => b.WebsiteKind == WebsiteKind.SocialOnly);
        Assert.All(all.Items, b => Assert.NotNull(b.Score));

        // Filtreler
        var konyaOtel = await api.GetAsync<PagedResult<BusinessListItem>>(
            $"/api/v1/businesses?cityId={cities.First(c => c.Name == "Konya").Id}&sectorId={sectors.First(s => s.Slug == "otel").Id}&pageSize=100");
        Assert.Equal(24, konyaOtel.TotalCount);
        var activeOnly = await api.GetAsync<PagedResult<BusinessListItem>>("/api/v1/businesses?websiteStatus=Active&pageSize=200");
        Assert.All(activeOnly.Items, b => Assert.Equal(WebsiteStatus.Active, b.WebsiteStatus));
        var sorted = await api.GetAsync<PagedResult<BusinessListItem>>("/api/v1/businesses?sort=-score&pageSize=50");
        Assert.Equal(sorted.Items.Select(b => b.Score).OrderByDescending(x => x), sorted.Items.Select(b => b.Score));
        var paged = await api.GetAsync<PagedResult<BusinessListItem>>("/api/v1/businesses?page=2&pageSize=10");
        Assert.Equal(10, paged.Items.Count);
        Assert.Equal(96, paged.TotalCount);

        // 5) Dashboard: mock varsayilan olarak gercek raporlardan ayri
        var real = await api.GetAsync<DashboardSummary>("/api/v1/dashboard/summary");
        Assert.Equal(0, real.TotalBusinesses);
        Assert.Equal(96, real.MockBusinesses);
        var withMock = await api.GetAsync<DashboardSummary>("/api/v1/dashboard/summary?includeMock=true");
        Assert.Equal(96, withMock.TotalBusinesses);
        Assert.Equal(96, withMock.Analyzed);
        Assert.True(withMock.SocialOnly > 0);
        var dist = await api.GetAsync<DashboardDistributions>("/api/v1/dashboard/lead-distribution?includeMock=true");
        Assert.Equal(96, dist.ByCity.Sum(x => x.Count));
        Assert.Equal(96, dist.ScoreBuckets.Sum(x => x.Count));

        // 6) Ilk "site yok" gozlemi tekrarlanabilir kontrolle NotFound olur
        var inacc = await api.GetAsync<PagedResult<AnalysisListItem>>("/api/v1/website-analyses?status=Inaccessible&pageSize=100");
        var dns = inacc.Items.First(a => a.FailureKind == "dns_nxdomain");
        await api.PostNoContentAsync($"/api/v1/businesses/{dns.BusinessId}/reanalyze");
        var notFound = await api.WaitForAsync(() => api.GetAsync<BusinessDetail>($"/api/v1/businesses/{dns.BusinessId}"),
            d => d.Summary.WebsiteStatus == WebsiteStatus.NotFound, 30);
        Assert.Equal(DigitalState.NoWebsiteVerified, notFound.DigitalState);
        Assert.Equal(2, notFound.Analyses.Count);
        Assert.Contains(notFound.Score!.Items, i => i.RuleCode == "NO_WEBSITE_VERIFIED");
        Assert.All(notFound.Score.Items, i => Assert.False(string.IsNullOrWhiteSpace(i.Explanation)));
        Assert.Contains(notFound.TemplateMatches, m => m.TemplateName != null);
        Assert.Contains(notFound.History, h => h.Action == "business.reanalyze");

        // 7) Sektor tasarimi eslesti
        var otelBusiness = konyaOtel.Items.First(b => b.MatchedTemplate != null);
        Assert.Contains(otelBusiness.MatchedTemplate, new[] { "Kayra Butik Otel", "Taşhan Konak Otel" });

        // 8) AI (sablon) taslagi: dogrulanmis veriye dayanir
        var draft = await api.PostOkAsync<DraftDto>($"/api/v1/businesses/{dns.BusinessId}/drafts",
            new { channel = "Email", includeDemoUrl = false });
        Assert.Equal(MessageStatus.Draft, draft.Status);
        Assert.Contains("bulamadik", draft.Body);
        Assert.Equal("template-mock-v1", draft.ModelName);
        Assert.True(draft.IsMock);
        Assert.False(draft.Compliance.Passed);
        Assert.Contains(draft.Compliance.Reasons, r => r.Code == "SENDING_DISABLED");
        Assert.Contains(draft.Compliance.Reasons, r => r.Code == "MOCK_BUSINESS");

        // 9) Onay: tam metni gormeden onay yok
        await api.PostNoContentAsyncExpectingOk($"/api/v1/drafts/{draft.Id}/submit-review");
        var wrong = await api.PostAsync($"/api/v1/drafts/{draft.Id}/approve", new { confirmedBody = "baska bir metin" });
        Assert.Equal(HttpStatusCode.Conflict, wrong.StatusCode);
        var approved = await api.PostOkAsync<DraftDto>($"/api/v1/drafts/{draft.Id}/approve", new { confirmedBody = draft.Body });
        Assert.Equal(MessageStatus.Approved, approved.Status);

        // 10) Uygunluk basarisiz: gonderim engellenir ve loglanir
        var send = await api.PostAsync($"/api/v1/outreach/{draft.Id}/send");
        Assert.Equal(HttpStatusCode.Conflict, send.StatusCode);
        Assert.Equal("SEND_BLOCKED", (await ApiClient.JsonOf(send)).GetProperty("code").GetString());
        var blockedDraft = await api.GetAsync<DraftDto>($"/api/v1/drafts/{draft.Id}");
        Assert.Equal(MessageStatus.Blocked, blockedDraft.Status);
        var logs = await api.GetAsync<PagedResult<OutreachLogDto>>("/api/v1/outreach/logs");
        Assert.Single(logs.Items);
        Assert.Equal(MessageStatus.Blocked, logs.Items[0].Status);
        Assert.DoesNotContain(logs.Items, l => l.Status == MessageStatus.Sent);

        // 11) Dogrulanmamis "web siteniz yok" iddiasi (site Active/Unverified iken) reddedilir
        var unverified = all.Items.First(b => b.WebsiteStatus == WebsiteStatus.Unverified && b.WebsiteKind == WebsiteKind.None);
        var manual = await api.PostOkAsync<DraftDto>($"/api/v1/businesses/{unverified.Id}/drafts",
            new { channel = "Email", includeDemoUrl = false, manualBody = "Merhaba, web siteniz yok. Size yardimci olabiliriz." });
        Assert.True(manual.IsManual);
        Assert.Contains(manual.Warnings, w => w.StartsWith("UNVERIFIED_NO_WEBSITE_CLAIM"));
        var submit = await api.PostAsync($"/api/v1/drafts/{manual.Id}/submit-review");
        Assert.Equal((HttpStatusCode)422, submit.StatusCode);

        // 12) Tum kritik olaylar audit log'da
        var audit = await api.GetAsync<JsonElement>("/api/v1/audit-logs?pageSize=200");
        var actions = audit.GetProperty("items").EnumerateArray().Select(x => x.GetProperty("action").GetString()).ToHashSet();
        foreach (var expected in new[] { "campaign.create", "campaign.start", "campaign.complete", "business.reanalyze", "draft.create", "draft.submit_review", "draft.approve", "outreach.blocked", "auth.login" })
            Assert.Contains(expected, actions);
    }
}

public class UsageConcurrencyTests : IClassFixture<TestFactory>
{
    private readonly TestFactory _f;
    public UsageConcurrencyTests(TestFactory f) => _f = f;

    /// <summary>PostgreSQL'de gerçek denemede bulunan hata: eşzamanlı işler ayın ilk kullanım kaydını çakıştırıyordu.</summary>
    [Fact]
    public async Task Parallel_usage_counting_never_loses_or_duplicates_the_monthly_row()
    {
        const int workers = 8, each = 10;
        var tasks = Enumerable.Range(0, workers).Select(_ => _f.WithDbAsync(async db =>
        {
            var tracker = new UsageTracker(db, TimeProvider.System);
            for (var i = 0; i < each; i++) await tracker.AddAsync("race_provider", 1, default);
        }));
        await Task.WhenAll(tasks);

        await _f.WithDbAsync(async db =>
        {
            var rows = await db.ProviderUsages.Where(u => u.Provider == "race_provider").ToListAsync();
            Assert.Single(rows);
            Assert.Equal(workers * each, rows[0].RequestCount);
        });
    }
}

public static class ApiClientExtensions
{
    public static async Task PostNoContentAsyncExpectingOk(this ApiClient api, string url) =>
        await ApiClient.EnsureOk(await api.PostAsync(url), url);
}

/// <summary>Gonderim ACIK ortami: yalnizca tum kapilar gecerse mock kanal uzerinden gider.</summary>
public class OutreachSendingTests : IClassFixture<OutreachSendingTests.Factory>
{
    public class Factory : TestFactory { public Factory() : base(new() { ["App:OutreachSendingEnabled"] = "true" }) { } }
    private readonly Factory _f;
    public OutreachSendingTests(Factory f) => _f = f;

    private const string GoodBody = "Merhaba, sektörünüze uygun hazır tasarımlarımızı paylaşmak isteriz.";

    private async Task<Guid> CreateRealBusinessAsync(string placeId = "real-1")
    {
        Guid id = Guid.Empty;
        await _f.WithDbAsync(async db =>
        {
            var city = await db.Cities.FirstAsync(c => c.Name == "Konya");
            var sector = await db.Sectors.FirstAsync(s => s.Slug == "otel");
            var b = new Business
            {
                Provider = "manual", ProviderPlaceId = placeId, Name = "Gercek Isletme", NormalizedName = "gercek isletme",
                CityId = city.Id, SectorId = sector.Id, PublicPhone = "0332 000 00 00", NormalizedPhone = "+903320000000",
                WebsiteStatus = WebsiteStatus.Unverified, IsMock = false
            };
            db.Businesses.Add(b);
            db.BusinessContacts.Add(new BusinessContact { BusinessId = b.Id, Channel = ContactChannel.Email, Value = "info@gercek.test", IsPublicBusinessContact = true });
            await db.SaveChangesAsync();
            id = b.Id;
        });
        return id;
    }

    private static async Task<DraftDto> ApprovedDraftAsync(ApiClient api, Guid businessId, string body = GoodBody)
    {
        var d = await api.PostOkAsync<DraftDto>($"/api/v1/businesses/{businessId}/drafts", new { channel = "Email", manualBody = body, manualSubject = "Konu" });
        await ApiClient.EnsureOk(await api.PostAsync($"/api/v1/drafts/{d.Id}/submit-review"), "submit");
        return await api.PostOkAsync<DraftDto>($"/api/v1/drafts/{d.Id}/approve", new { confirmedBody = d.Body });
    }

    private static Task GrantConsent(ApiClient api, Guid id, LegalReviewStatus legal = LegalReviewStatus.Approved) =>
        api.PostNoContentAsync($"/api/v1/businesses/{id}/consent", new
        {
            channel = "Email", consentStatus = "Granted", consentSource = "Is ortagi formu", evidenceReference = "form-123",
            legalBasisReviewStatus = legal.ToString(), iysStatus = "Verified"
        });

    [Fact]
    public async Task Without_consent_sending_is_blocked_even_when_enabled_and_approved()
    {
        var api = await _f.LoginAsync();
        var id = await CreateRealBusinessAsync("real-noconsent");
        var d = await ApprovedDraftAsync(api, id);
        Assert.Contains(d.Compliance.Reasons.Select(r => r.Code), c => c == "CONSENT_NOT_GRANTED");
        Assert.DoesNotContain(d.Compliance.Reasons.Select(r => r.Code), c => c == "SENDING_DISABLED");

        var r = await api.PostAsync($"/api/v1/outreach/{d.Id}/send");
        Assert.Equal(HttpStatusCode.Conflict, r.StatusCode);
    }

    [Fact]
    public async Task Consent_without_legal_review_still_blocks()
    {
        var api = await _f.LoginAsync();
        var id = await CreateRealBusinessAsync("real-nolegal");
        await GrantConsent(api, id, LegalReviewStatus.NotReviewed);
        var d = await ApprovedDraftAsync(api, id);
        Assert.Contains(d.Compliance.Reasons, r => r.Code == "LEGAL_REVIEW_PENDING");
        Assert.Equal(HttpStatusCode.Conflict, (await api.PostAsync($"/api/v1/outreach/{d.Id}/send")).StatusCode);
    }

    [Fact]
    public async Task All_gates_passed_sends_once_idempotently_and_blocks_resend()
    {
        var api = await _f.LoginAsync();
        var id = await CreateRealBusinessAsync("real-ok");
        await GrantConsent(api, id);
        var d = await ApprovedDraftAsync(api, id);
        Assert.True(d.Compliance.Passed);

        // Idempotency-Key header ile
        var req = new HttpRequestMessage(HttpMethod.Post, $"/api/v1/outreach/{d.Id}/send");
        req.Headers.Add("Idempotency-Key", "key-1");
        var sent = await api.Http.SendAsync(req);
        Assert.Equal(HttpStatusCode.OK, sent.StatusCode);
        var log1 = (await sent.Content.ReadFromJsonAsync<OutreachLogDto>(TestJson.Options))!;

        Assert.Equal(MessageStatus.Sent, log1.Status);
        Assert.StartsWith("mock-", log1.ProviderMessageId);

        // ayni anahtar = ayni sonuc, ikinci gonderim yok
        var again = new HttpRequestMessage(HttpMethod.Post, $"/api/v1/outreach/{d.Id}/send");
        again.Headers.Add("Idempotency-Key", "key-1");
        var log2 = (await (await api.Http.SendAsync(again)).Content.ReadFromJsonAsync<OutreachLogDto>(TestJson.Options))!;
        Assert.Equal(log1.Id, log2.Id);

        // farkli anahtar ile tekrar gonderim: reddedilir
        var other = new HttpRequestMessage(HttpMethod.Post, $"/api/v1/outreach/{d.Id}/send");
        other.Headers.Add("Idempotency-Key", "key-2");
        Assert.Equal(HttpStatusCode.Conflict, (await api.Http.SendAsync(other)).StatusCode);
        // anahtarsiz tekrar da reddedilir
        Assert.Equal(HttpStatusCode.Conflict, (await api.PostAsync($"/api/v1/outreach/{d.Id}/send")).StatusCode);

        var logs = await api.GetAsync<PagedResult<OutreachLogDto>>("/api/v1/outreach/logs");
        Assert.Equal(1, logs.Items.Count(l => l.MessageDraftId == d.Id && l.Status == MessageStatus.Sent));
        Assert.Equal(MessageStatus.Sent, (await api.GetAsync<DraftDto>($"/api/v1/drafts/{d.Id}")).Status);
    }

    [Fact]
    public async Task Editing_after_approval_invalidates_approval()
    {
        var api = await _f.LoginAsync();
        var id = await CreateRealBusinessAsync("real-edit");
        await GrantConsent(api, id);
        var d = await ApprovedDraftAsync(api, id);

        var edited = await api.PutAsync($"/api/v1/drafts/{d.Id}", new { subject = "Konu", body = GoodBody + " Tesekkurler." });
        edited.EnsureSuccessStatusCode();
        var now = await api.GetAsync<DraftDto>($"/api/v1/drafts/{d.Id}");
        Assert.Equal(MessageStatus.Draft, now.Status);
        Assert.Null(now.ApprovedAt);
        Assert.Equal(HttpStatusCode.Conflict, (await api.PostAsync($"/api/v1/outreach/{d.Id}/send")).StatusCode);
    }

    [Fact]
    public async Task Suppression_after_approval_blocks_sending_and_marks_drafts()
    {
        var api = await _f.LoginAsync();
        var id = await CreateRealBusinessAsync("real-supp");
        await GrantConsent(api, id);
        var d = await ApprovedDraftAsync(api, id);

        await api.PostNoContentAsync($"/api/v1/businesses/{id}/suppress", new { reason = "Iletisim istemiyor" });

        var after = await api.GetAsync<DraftDto>($"/api/v1/drafts/{d.Id}");
        Assert.Equal(MessageStatus.Suppressed, after.Status);
        Assert.Equal(HttpStatusCode.Conflict, (await api.PostAsync($"/api/v1/outreach/{d.Id}/send")).StatusCode);
        var list = await api.GetAsync<List<SuppressionDto>>("/api/v1/suppression-list");
        Assert.Contains(list, s => s.BusinessId == id);

        // yeni taslak olusturulsa bile engelli
        var d2 = await ApprovedDraftAsync(api, id);
        Assert.Contains(d2.Compliance.Reasons, r => r.Code == "SUPPRESSED");
        Assert.Equal(HttpStatusCode.Conflict, (await api.PostAsync($"/api/v1/outreach/{d2.Id}/send")).StatusCode);
    }

    [Fact]
    public async Task Draft_with_unapproved_url_cannot_be_submitted()
    {
        var api = await _f.LoginAsync();
        var id = await CreateRealBusinessAsync("real-url");
        var d = await api.PostOkAsync<DraftDto>($"/api/v1/businesses/{id}/drafts",
            new { channel = "Email", manualBody = "Bakin: https://uydurma-demo.example.org/site" });
        Assert.Contains(d.Warnings, w => w.StartsWith("UNAPPROVED_URL"));
        Assert.Equal((HttpStatusCode)422, (await api.PostAsync($"/api/v1/drafts/{d.Id}/submit-review")).StatusCode);
    }
}
