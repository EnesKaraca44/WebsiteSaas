using System.Net.Http.Headers;
using System.Net.Http.Json;
using System.Text.Json;
using System.Text.Json.Serialization;
using LeadPlatform.Application;
using LeadPlatform.Application.Services;
using LeadPlatform.Domain;
using LeadPlatform.Infrastructure.Persistence;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.DependencyInjection.Extensions;
using Microsoft.Extensions.Logging.Abstractions;
using Microsoft.Extensions.Options;

namespace LeadPlatform.Tests;

public static class TestJson
{
    public static readonly JsonSerializerOptions Options = new(JsonSerializerDefaults.Web) { Converters = { new JsonStringEnumConverter() } };
}

/// <summary>Gercek host + SQLite dosya veritabani + mock saglayicilar. Docker/PostgreSQL gerekmez.</summary>
public class TestFactory : WebApplicationFactory<Program>
{
    public const string AdminEmail = "admin@test.local";
    public const string AdminPassword = "Test-Password-12345";

    private readonly string _dbPath = Path.Combine(Path.GetTempPath(), $"leadplatform-test-{Guid.NewGuid():N}.db");
    private readonly Dictionary<string, string> _settings;

    public TestFactory() : this(null) { }

    protected TestFactory(Dictionary<string, string>? overrides)
    {
        _settings = new Dictionary<string, string>
        {
            ["Admin:Email"] = AdminEmail,
            ["Admin:Password"] = AdminPassword,
            ["Discovery:Provider"] = "mock",
            ["Analyzer:Provider"] = "mock",
            ["Llm:Provider"] = "mock",
            ["App:PollSeconds"] = "0.1",
            ["App:NotFoundMinGapMinutes"] = "0",
            ["App:MaxConcurrentDiscoveryJobs"] = "1",
            ["App:MaxConcurrentBrowserJobs"] = "1",
            ["App:DiscoveryCooldownDays"] = "0",
            ["App:RetryBaseSeconds"] = "1",
            ["RateLimit:PerMinute"] = "100000",
            ["RateLimit:LoginPerMinute"] = "1000"
        };
        if (overrides != null) foreach (var kv in overrides) _settings[kv.Key] = kv.Value;
    }

    protected override void ConfigureWebHost(IWebHostBuilder builder)
    {
        builder.UseEnvironment("Testing");
        foreach (var kv in _settings) builder.UseSetting(kv.Key, kv.Value);
        builder.ConfigureServices(services =>
        {
            services.RemoveAll<DbContextOptions<AppDbContext>>();
            services.RemoveAll<IDbContextOptionsConfiguration<AppDbContext>>();
            services.AddDbContext<AppDbContext>(o => o.UseSqlite($"Data Source={_dbPath};Default Timeout=30"));
        });
    }

    protected override void Dispose(bool disposing)
    {
        base.Dispose(disposing);
        SqliteConnection.ClearAllPools();
        foreach (var f in new[] { _dbPath, _dbPath + "-wal", _dbPath + "-shm" })
            try { File.Delete(f); } catch { /* temp dosyasi */ }
    }

    public async Task<ApiClient> LoginAsync()
    {
        var c = CreateClient();
        var resp = await c.PostAsJsonAsync("/api/v1/auth/login", new { email = AdminEmail, password = AdminPassword });
        resp.EnsureSuccessStatusCode();
        var body = await resp.Content.ReadFromJsonAsync<JsonElement>();
        c.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", body.GetProperty("token").GetString());
        return new ApiClient(c);
    }

    public async Task WithDbAsync(Func<AppDbContext, Task> action)
    {
        using var scope = Services.CreateScope();
        await action(scope.ServiceProvider.GetRequiredService<AppDbContext>());
    }
}

public class ApiClient(HttpClient http)
{
    public HttpClient Http => http;

    public async Task<T> GetAsync<T>(string url)
    {
        var r = await http.GetAsync(url);
        await EnsureOk(r, url);
        return (await r.Content.ReadFromJsonAsync<T>(TestJson.Options))!;
    }

    public async Task<HttpResponseMessage> PostAsync(string url, object? body = null) =>
        await http.PostAsync(url, body is null ? null : JsonContent.Create(body, options: TestJson.Options));

    public async Task<HttpResponseMessage> PutAsync(string url, object body) => await http.PutAsJsonAsync(url, body, TestJson.Options);

    public async Task<T> PostOkAsync<T>(string url, object? body = null)
    {
        var r = await PostAsync(url, body);
        await EnsureOk(r, url);
        return (await r.Content.ReadFromJsonAsync<T>(TestJson.Options))!;
    }

    public async Task PostNoContentAsync(string url, object? body = null) => await EnsureOk(await PostAsync(url, body), url);

    public static async Task EnsureOk(HttpResponseMessage r, string url)
    {
        if (!r.IsSuccessStatusCode)
            throw new Xunit.Sdk.XunitException($"{url} -> {(int)r.StatusCode}: {await r.Content.ReadAsStringAsync()}");
    }

    public static async Task<JsonElement> JsonOf(HttpResponseMessage r) => await r.Content.ReadFromJsonAsync<JsonElement>();

    public async Task<T> WaitForAsync<T>(Func<Task<T>> get, Func<T, bool> done, int timeoutSeconds = 60)
    {
        var until = DateTime.UtcNow.AddSeconds(timeoutSeconds);
        T last = await get();
        while (!done(last))
        {
            if (DateTime.UtcNow > until) throw new Xunit.Sdk.XunitException($"Zaman asimi. Son durum: {JsonSerializer.Serialize(last, TestJson.Options)}");
            await Task.Delay(150);
            last = await get();
        }
        return last;
    }
}

// ---------------- Host'suz servis testleri icin yardimcilar ----------------

public sealed class TestDb : IDisposable
{
    private readonly SqliteConnection _conn;
    public AppDbContext Db { get; }

    public TestDb()
    {
        _conn = new SqliteConnection("DataSource=:memory:");
        _conn.Open();
        Db = new AppDbContext(new DbContextOptionsBuilder<AppDbContext>().UseSqlite(_conn).Options);
        Db.Database.EnsureCreated();
    }

    public void Dispose() { Db.Dispose(); _conn.Dispose(); }
}

public class FakeUser : ICurrentUser { public string? UserId => "tester@local"; }

public class FakeProvider(Func<DiscoveryQuery, DiscoveryPageResult> search, bool isMock = true) : IBusinessDiscoveryProvider
{
    public string Name => isMock ? "mock" : "fake_real";
    public bool IsMock => isMock;
    public int Calls { get; private set; }
    public Task<DiscoveryPageResult> SearchAsync(DiscoveryQuery q, CancellationToken ct) { Calls++; return Task.FromResult(search(q)); }
    public Task<BusinessDetailsResult?> GetDetailsAsync(string id, CancellationToken ct) => Task.FromResult<BusinessDetailsResult?>(null);
}

public class FakeClock(DateTime now) : TimeProvider
{
    public DateTime Now { get; set; } = now;
    public override DateTimeOffset GetUtcNow() => new(DateTime.SpecifyKind(Now, DateTimeKind.Utc));
}

public class Services
{
    public required AppDbContext Db { get; init; }
    public required CampaignService Campaigns { get; init; }
    public required DiscoveryService Discovery { get; init; }
    public required AnalysisService Analysis { get; init; }
    public required JobQueue Queue { get; init; }
    public required UsageTracker Usage { get; init; }
    public required BusinessService Businesses { get; init; }

    public static Services Build(AppDbContext db, IBusinessDiscoveryProvider provider, IWebsiteAnalyzer? analyzer = null,
        AppOptions? options = null, TimeProvider? clock = null)
    {
        var o = Options.Create(options ?? new AppOptions { DiscoveryCooldownDays = 0, NotFoundMinGapMinutes = 0 });
        clock ??= TimeProvider.System;
        var user = new FakeUser();
        var audit = new AuditLogger(db, user);
        var usage = new UsageTracker(db, clock);
        var pipeline = new LeadPipeline(db, clock);
        var campaigns = new CampaignService(db, user, audit, provider, clock);
        analyzer ??= new LeadPlatform.Infrastructure.Providers.MockWebsiteAnalyzer();
        return new Services
        {
            Db = db, Campaigns = campaigns, Usage = usage,
            Discovery = new DiscoveryService(db, provider, usage, pipeline, campaigns, o, clock, NullLogger<DiscoveryService>.Instance),
            Analysis = new AnalysisService(db, analyzer, pipeline, campaigns, o, clock, NullLogger<AnalysisService>.Instance),
            Queue = new JobQueue(db, clock, o),
            Businesses = new BusinessService(db, audit, pipeline, clock, user)
        };
    }

    /// <summary>Sehir + sektor + calisan kampanya olusturur ve tek discovery job'u dondurur.</summary>
    public async Task<(Campaign campaign, DiscoveryJob job, City city, Sector sector)> StartCampaignAsync(int? max = null)
    {
        await Seeder.SeedCatalogAsync(Db);
        var city = await Db.Cities.FirstAsync(c => c.Name == "Konya");
        var sector = await Db.Sectors.FirstAsync(s => s.Slug == "otel");
        var dto = await Campaigns.CreateAsync(new CreateCampaignRequest("t", new() { city.Id }, new() { sector.Id }, AnalysisProfile.Basic, max, null), default);
        await Campaigns.StartAsync(dto.Id, default);
        var job = await Db.DiscoveryJobs.FirstAsync(j => j.CampaignId == dto.Id);
        return (await Db.Campaigns.FirstAsync(c => c.Id == dto.Id), job, city, sector);
    }

    public static DiscoveredBusiness Item(string id, string name, string? phone = null, string? website = null, bool mock = true) =>
        new(mock ? "mock" : "fake_real", id, name, null, $"{name} Mah. 1. Sk., Konya", phone, website, null, true, mock, DateTime.UtcNow);
}
