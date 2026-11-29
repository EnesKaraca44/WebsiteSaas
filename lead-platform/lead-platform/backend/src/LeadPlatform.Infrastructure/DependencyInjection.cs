using LeadPlatform.Application;
using LeadPlatform.Application.Services;
using LeadPlatform.Infrastructure.Persistence;
using LeadPlatform.Infrastructure.Providers;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;

namespace LeadPlatform.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddLeadPlatform(this IServiceCollection services, IConfiguration config, Action<DbContextOptionsBuilder>? configureDb = null)
    {
        services.Configure<AppOptions>(config.GetSection(AppOptions.Section));
        services.Configure<GooglePlacesOptions>(config.GetSection(GooglePlacesOptions.Section));
        services.Configure<BrowserWorkerOptions>(config.GetSection(BrowserWorkerOptions.Section));
        services.Configure<LlmOptions>(config.GetSection(LlmOptions.Section));

        services.AddDbContext<AppDbContext>(o =>
        {
            if (configureDb != null) configureDb(o);
            else if ((config["Database:Provider"] ?? "postgres").Equals("sqlite", StringComparison.OrdinalIgnoreCase))
                // Yalnızca yerel deneme içindir (PostgreSQL kurmadan). Üretim: PostgreSQL.
                o.UseSqlite(config.GetConnectionString("DefaultConnection"));
            else o.UseNpgsql(config.GetConnectionString("DefaultConnection"));
        });
        services.AddScoped<IAppDbContext>(sp => sp.GetRequiredService<AppDbContext>());
        services.AddSingleton(TimeProvider.System);

        // Saglayici secimi konfigurasyondan: mock varsayilan.
        var discovery = (config["Discovery:Provider"] ?? "mock").ToLowerInvariant();
        if (discovery == "google_places")
        {
            services.AddHttpClient<IBusinessDiscoveryProvider, GooglePlacesDiscoveryProvider>(c => c.Timeout = TimeSpan.FromSeconds(30))
                .AddStandardResilienceHandler();
        }
        else services.AddSingleton<IBusinessDiscoveryProvider, MockBusinessDiscoveryProvider>();

        var analyzer = (config["Analyzer:Provider"] ?? "mock").ToLowerInvariant();
        if (analyzer == "worker")
            services.AddHttpClient<IWebsiteAnalyzer, HttpBrowserWorkerClient>(c =>
                c.Timeout = TimeSpan.FromSeconds(config.GetValue("BrowserWorker:TimeoutSeconds", 120)));
        else services.AddSingleton<IWebsiteAnalyzer, MockWebsiteAnalyzer>();

        var ai = (config["Llm:Provider"] ?? "mock").ToLowerInvariant();
        if (ai == "anthropic")
        {
            services.AddHttpClient<ILlmClient, AnthropicLlmClient>(c => c.Timeout = TimeSpan.FromSeconds(60));
            services.AddScoped<IDraftGenerator, LlmDraftGenerator>();
        }
        else services.AddSingleton<IDraftGenerator, TemplateDraftGenerator>();

        services.AddSingleton<IOutreachChannel, MockOutreachChannel>();

        services.AddScoped<AuditLogger>();
        services.AddScoped<UsageTracker>();
        services.AddScoped<BrandService>();
        services.AddScoped<LeadPipeline>();
        services.AddScoped<CampaignService>();
        services.AddScoped<CatalogService>();
        services.AddScoped<DiscoveryService>();
        services.AddScoped<AnalysisService>();
        services.AddScoped<JobQueue>();
        services.AddScoped<BusinessService>();
        services.AddScoped<DraftService>();
        services.AddScoped<OutreachService>();
        services.AddScoped<DashboardService>();

        services.AddHostedService<JobRunnerService>();
        return services;
    }
}

/// <summary>Arka plan is calistirici: DB kuyrugundan discovery ve analiz islerini ceker.</summary>
public class JobRunnerService(IServiceScopeFactory scopes, IOptions<AppOptions> options, ILogger<JobRunnerService> log) : BackgroundService
{
    private readonly AppOptions _o = options.Value;

    protected override async Task ExecuteAsync(CancellationToken stop)
    {
        if (!_o.RunBackgroundJobs) { log.LogInformation("Arka plan isleri kapali."); return; }
        try
        {
            using var s = scopes.CreateScope();
            var n = await s.ServiceProvider.GetRequiredService<JobQueue>().RecoverStaleAsync(all: true, stop);
            if (n > 0) log.LogWarning("Baslangicta {Count} yarim kalmis is kurtarildi.", n);
        }
        catch (Exception ex) { log.LogError(ex, "Baslangic kurtarma hatasi"); }

        var loops = new List<Task>();
        for (var i = 0; i < Math.Max(1, _o.MaxConcurrentDiscoveryJobs); i++) loops.Add(Loop("discovery", stop));
        for (var i = 0; i < Math.Max(1, _o.MaxConcurrentBrowserJobs); i++) loops.Add(Loop("analysis", stop));
        loops.Add(RecoveryLoop(stop));
        await Task.WhenAll(loops);
    }

    private async Task Loop(string kind, CancellationToken stop)
    {
        while (!stop.IsCancellationRequested)
        {
            var worked = false;
            try
            {
                using var scope = scopes.CreateScope();
                var sp = scope.ServiceProvider;
                var queue = sp.GetRequiredService<JobQueue>();
                if (kind == "discovery")
                {
                    var id = await queue.ClaimDiscoveryAsync(stop);
                    if (id != null) { worked = true; await sp.GetRequiredService<DiscoveryService>().RunAsync(id.Value, stop); }
                }
                else
                {
                    var id = await queue.ClaimAnalysisAsync(stop);
                    if (id != null) { worked = true; await sp.GetRequiredService<AnalysisService>().RunAsync(id.Value, stop); }
                }
            }
            catch (OperationCanceledException) when (stop.IsCancellationRequested) { return; }
            catch (Exception ex) { log.LogError(ex, "{Kind} dongusu hatasi", kind); }

            if (!worked)
                try { await Task.Delay(TimeSpan.FromSeconds(Math.Max(0.05, _o.PollSeconds)), stop); } catch (OperationCanceledException) { return; }
        }
    }

    private async Task RecoveryLoop(CancellationToken stop)
    {
        while (!stop.IsCancellationRequested)
        {
            try { await Task.Delay(TimeSpan.FromMinutes(1), stop); } catch (OperationCanceledException) { return; }
            try
            {
                using var scope = scopes.CreateScope();
                await scope.ServiceProvider.GetRequiredService<JobQueue>().RecoverStaleAsync(all: false, stop);
            }
            catch (Exception ex) { log.LogError(ex, "Bayat is kurtarma hatasi"); }
        }
    }
}
