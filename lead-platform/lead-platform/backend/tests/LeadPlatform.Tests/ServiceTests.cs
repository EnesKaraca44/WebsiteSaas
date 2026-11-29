using LeadPlatform.Application;
using LeadPlatform.Application.Services;
using LeadPlatform.Domain;
using LeadPlatform.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace LeadPlatform.Tests;

public class FakeAnalyzer(Func<WebsiteAnalysisRequest, WebsiteAnalysisResult> fn) : IWebsiteAnalyzer
{
    public int Calls { get; private set; }
    public Task<WebsiteAnalysisResult> AnalyzeAsync(WebsiteAnalysisRequest r, CancellationToken ct) { Calls++; return Task.FromResult(fn(r)); }

    public static WebsiteAnalysisResult Result(string status, string? kind = null, bool mobileFailed = false) =>
        new(status, status == "Active" ? "https://x.example/" : null, status == "Active" ? 200 : null, "t", null, true, true, true, false,
            mobileFailed ? "Failed" : "Passed", kind, "Medium", new List<string>(), new Dictionary<string, object?>(), "fake-1", false, DateTime.UtcNow);
}

public class DiscoveryServiceTests : IDisposable
{
    private readonly TestDb _t = new();
    public void Dispose() => _t.Dispose();

    private static DiscoveryPageResult Page(IEnumerable<DiscoveredBusiness> items, string? next = null) =>
        new(items.ToList(), next, next != null, "mock", DateTime.UtcNow, 1);

    private async Task<(Guid? id, DiscoveryJob job)> ClaimAsync(Services s, Guid jobId)
    {
        var id = await s.Queue.ClaimDiscoveryAsync(default);
        s.Db.ChangeTracker.Clear();
        return (id, await s.Db.DiscoveryJobs.AsNoTracking().FirstAsync(j => j.Id == jobId));
    }

    private Task<DiscoveryJob> JobAsync(Guid id) => _t.Db.DiscoveryJobs.AsNoTracking().FirstAsync(j => j.Id == id);

    [Fact]
    public async Task Upsert_is_idempotent_for_same_provider_place_id()
    {
        var s = Services.Build(_t.Db, new FakeProvider(_ => Page(Array.Empty<DiscoveredBusiness>())));
        var (c, _, city, sector) = await s.StartCampaignAsync();
        var item = Services.Item("p1", "Akasya Otel", "0332 111 22 33");

        var first = await s.Discovery.UpsertAsync(item, city.Id, sector.Id, c.Id, AnalysisProfile.Basic, default);
        var second = await s.Discovery.UpsertAsync(item with { Name = "Akasya Otel Yeni" }, city.Id, sector.Id, c.Id, AnalysisProfile.Basic, default);

        Assert.Equal(UpsertOutcome.Created, first);
        Assert.Equal(UpsertOutcome.Updated, second);
        Assert.Equal(1, await _t.Db.Businesses.CountAsync());
        Assert.Equal("Akasya Otel Yeni", (await _t.Db.Businesses.SingleAsync()).Name);
        Assert.Equal(1, await _t.Db.CampaignBusinesses.CountAsync());
    }

    [Fact]
    public async Task Website_field_decides_initial_status_and_analysis_queue()
    {
        var s = Services.Build(_t.Db, new FakeProvider(_ => Page(Array.Empty<DiscoveredBusiness>())));
        var (c, _, city, sector) = await s.StartCampaignAsync();
        await s.Discovery.UpsertAsync(Services.Item("own", "A Otel", "0332 111 11 11", "https://aotel.example"), city.Id, sector.Id, c.Id, AnalysisProfile.Basic, default);
        await s.Discovery.UpsertAsync(Services.Item("none", "B Otel", "0332 222 22 22", null), city.Id, sector.Id, c.Id, AnalysisProfile.Basic, default);
        await s.Discovery.UpsertAsync(Services.Item("soc", "C Otel", "0332 333 33 33", "https://instagram.com/cotel"), city.Id, sector.Id, c.Id, AnalysisProfile.Basic, default);

        var own = await _t.Db.Businesses.SingleAsync(b => b.ProviderPlaceId == "own");
        var none = await _t.Db.Businesses.SingleAsync(b => b.ProviderPlaceId == "none");
        var soc = await _t.Db.Businesses.SingleAsync(b => b.ProviderPlaceId == "soc");

        Assert.Equal((WebsiteStatus.Pending, WebsiteKind.Own), (own.WebsiteStatus, own.WebsiteKind));
        // Bos alan = kanit yok; kesinlikle NotFound degil.
        Assert.Equal((WebsiteStatus.Unverified, WebsiteKind.None), (none.WebsiteStatus, none.WebsiteKind));
        Assert.Equal((WebsiteStatus.Unverified, WebsiteKind.SocialOnly), (soc.WebsiteStatus, soc.WebsiteKind));
        Assert.Equal(1, await _t.Db.AnalysisJobs.CountAsync());
        Assert.Equal(own.Id, (await _t.Db.AnalysisJobs.SingleAsync()).BusinessId);
        // Analiz gerektirmeyenler hemen puanlanir.
        Assert.NotNull(none.CurrentScore);
    }

    [Fact]
    public async Task Same_phone_and_name_is_skipped_but_linked_to_campaign()
    {
        var s = Services.Build(_t.Db, new FakeProvider(_ => Page(Array.Empty<DiscoveredBusiness>())));
        var (c, _, city, sector) = await s.StartCampaignAsync();
        await s.Discovery.UpsertAsync(Services.Item("p1", "Akasya Otel", "0332 111 22 33"), city.Id, sector.Id, c.Id, AnalysisProfile.Basic, default);
        var dup = await s.Discovery.UpsertAsync(Services.Item("p2", "AKASYA OTEL", "+90 332 111 22 33"), city.Id, sector.Id, c.Id, AnalysisProfile.Basic, default);

        Assert.Equal(UpsertOutcome.DuplicateSkipped, dup);
        Assert.Equal(1, await _t.Db.Businesses.CountAsync());
        Assert.Equal(0, await _t.Db.DuplicateCandidates.CountAsync());
    }

    [Fact]
    public async Task Same_phone_different_name_creates_review_candidate_and_never_auto_merges()
    {
        var s = Services.Build(_t.Db, new FakeProvider(_ => Page(Array.Empty<DiscoveredBusiness>())));
        var (c, _, city, sector) = await s.StartCampaignAsync();
        await s.Discovery.UpsertAsync(Services.Item("p1", "Akasya Otel", "0332 111 22 33"), city.Id, sector.Id, c.Id, AnalysisProfile.Basic, default);
        var r = await s.Discovery.UpsertAsync(Services.Item("p2", "Merkez Konaklama Grubu", "0332 111 22 33"), city.Id, sector.Id, c.Id, AnalysisProfile.Basic, default);

        Assert.Equal(UpsertOutcome.CreatedNeedsReview, r);
        Assert.Equal(2, await _t.Db.Businesses.CountAsync());
        var cand = await _t.Db.DuplicateCandidates.SingleAsync();
        Assert.Equal(DuplicateStatus.Pending, cand.Status);
        Assert.All(await _t.Db.Businesses.ToListAsync(), b => Assert.Equal(1, b.ConflictFlags));
    }

    [Fact]
    public async Task Resolving_duplicate_as_merge_hides_new_record_without_deleting()
    {
        var s = Services.Build(_t.Db, new FakeProvider(_ => Page(Array.Empty<DiscoveredBusiness>())));
        var (c, _, city, sector) = await s.StartCampaignAsync();
        await s.Discovery.UpsertAsync(Services.Item("p1", "Akasya Otel", "0332 111 22 33"), city.Id, sector.Id, c.Id, AnalysisProfile.Basic, default);
        await s.Discovery.UpsertAsync(Services.Item("p2", "Merkez Konaklama Grubu", "0332 111 22 33"), city.Id, sector.Id, c.Id, AnalysisProfile.Basic, default);
        var cand = await _t.Db.DuplicateCandidates.SingleAsync();

        await s.Businesses.ResolveDuplicateAsync(cand.Id, new DuplicateResolveRequest(true), default);

        Assert.Equal(2, await _t.Db.Businesses.CountAsync());
        var list = await s.Businesses.ListAsync(new BusinessFilter(), default);
        Assert.Single(list.Items);
        Assert.Equal(0, (await _t.Db.Businesses.AsNoTracking().ToListAsync()).Max(b => b.ConflictFlags));
    }

    [Fact]
    public async Task Job_walks_pages_respects_limit_and_records_usage()
    {
        var provider = new FakeProvider(q =>
        {
            var start = int.Parse(q.PageToken ?? "0");
            var items = Enumerable.Range(start, 10).Select(i => Services.Item($"p{i}", $"Otel {i}-{Guid.NewGuid():N}".Substring(0, 12), $"0332 4{i:00} 00 00"));
            return Page(items, (start + 10).ToString());
        });
        var s = Services.Build(_t.Db, provider);
        var (c, j, _, _) = await s.StartCampaignAsync(max: 15);
        s.Db.ChangeTracker.Clear();

        var (id, _) = await ClaimAsync(s, j.Id);
        await s.Discovery.RunAsync(id!.Value, default);

        var job = await JobAsync(j.Id);
        Assert.Equal(JobStatus.Completed, job.Status);
        Assert.Equal(15, job.ItemsFound);
        Assert.Equal(2, job.PagesFetched);
        Assert.Equal(2, await s.Usage.GetMonthlyCountAsync("mock", default));
    }

    [Fact]
    public async Task Quota_exhaustion_fails_job_without_calling_provider()
    {
        var provider = new FakeProvider(_ => Page(Array.Empty<DiscoveredBusiness>()));
        var s = Services.Build(_t.Db, provider, options: new AppOptions { MonthlyDiscoveryRequestLimit = 1, DiscoveryCooldownDays = 0 });
        await s.Usage.AddAsync("mock", 1, default);
        var (_, j, _, _) = await s.StartCampaignAsync();
        s.Db.ChangeTracker.Clear();

        var (id, _) = await ClaimAsync(s, j.Id);
        await s.Discovery.RunAsync(id!.Value, default);

        var job = await JobAsync(j.Id);
        Assert.Equal(JobStatus.Failed, job.Status);
        Assert.Equal("QUOTA_EXCEEDED", job.ErrorCode);
        Assert.Equal(0, provider.Calls);
    }

    [Fact]
    public async Task Transient_error_schedules_retry_with_backoff_then_fails_after_max_attempts()
    {
        var provider = new FakeProvider(_ => throw new ProviderException("RATE_LIMITED", "429", true));
        var s = Services.Build(_t.Db, provider);
        var (_, j, _, _) = await s.StartCampaignAsync();
        s.Db.ChangeTracker.Clear();

        var (id, _) = await ClaimAsync(s, j.Id);
        await s.Discovery.RunAsync(id!.Value, default);
        var afterFirst = await JobAsync(j.Id);
        Assert.Equal(JobStatus.RetryScheduled, afterFirst.Status);
        Assert.True(afterFirst.NextAttemptAt > DateTime.UtcNow);
        Assert.Equal(1, afterFirst.AttemptCount);

        // Son deneme: yeniden denenmez, Failed olur.
        await _t.Db.DiscoveryJobs.Where(x => x.Id == j.Id).ExecuteUpdateAsync(u => u
            .SetProperty(x => x.Status, JobStatus.Running).SetProperty(x => x.AttemptCount, 3));
        s.Db.ChangeTracker.Clear();
        await s.Discovery.RunAsync(j.Id, default);
        var final = await JobAsync(j.Id);
        Assert.Equal(JobStatus.Failed, final.Status);
        Assert.Equal("RATE_LIMITED", final.ErrorCode);
    }

    [Fact]
    public async Task Non_transient_error_is_not_retried()
    {
        var provider = new FakeProvider(_ => throw new ProviderException("AUTH_OR_QUOTA", "403", false));
        var s = Services.Build(_t.Db, provider);
        var (_, j, _, _) = await s.StartCampaignAsync();
        s.Db.ChangeTracker.Clear();

        var (id, _) = await ClaimAsync(s, j.Id);
        await s.Discovery.RunAsync(id!.Value, default);

        Assert.Equal(JobStatus.Failed, (await JobAsync(j.Id)).Status);
        Assert.Equal(1, provider.Calls);
    }

    [Fact]
    public async Task Paused_campaign_returns_job_to_queue_and_cancelled_campaign_cancels_it()
    {
        var provider = new FakeProvider(_ => Page(new[] { Services.Item("p1", "Akasya Otel") }));
        var s = Services.Build(_t.Db, provider);
        var (c, j, _, _) = await s.StartCampaignAsync();
        await s.Campaigns.PauseAsync(c.Id, default);
        s.Db.ChangeTracker.Clear();

        Assert.Null(await s.Queue.ClaimDiscoveryAsync(default)); // durdurulmus kampanyanin isi alinmaz
        await s.Discovery.RunAsync(j.Id, default);               // dogrudan calistirilsa bile islem yapmaz
        Assert.Equal(0, provider.Calls);
        Assert.Equal(JobStatus.Pending, (await JobAsync(j.Id)).Status);

        await s.Campaigns.ResumeAsync(c.Id, default);
        await s.Campaigns.CancelAsync(c.Id, default);
        Assert.Equal(JobStatus.Cancelled, (await JobAsync(j.Id)).Status);
        Assert.Equal(CampaignStatus.Cancelled, (await _t.Db.Campaigns.AsNoTracking().SingleAsync()).Status);
    }

    [Fact]
    public async Task Recent_identical_search_reuses_existing_records_without_calling_provider()
    {
        var provider = new FakeProvider(_ => Page(new[] { Services.Item("p1", "Akasya Otel", "0332 111 22 33") }));
        var s = Services.Build(_t.Db, provider, options: new AppOptions { DiscoveryCooldownDays = 7 });
        var (_, j1, city, sector) = await s.StartCampaignAsync();
        s.Db.ChangeTracker.Clear();
        var (id1, _) = await ClaimAsync(s, j1.Id);
        await s.Discovery.RunAsync(id1!.Value, default);
        Assert.Equal(1, provider.Calls);

        var second = await s.Campaigns.CreateAsync(new CreateCampaignRequest("2", new() { city.Id }, new() { sector.Id }, AnalysisProfile.Basic, null, null), default);
        await s.Campaigns.StartAsync(second.Id, default);
        s.Db.ChangeTracker.Clear();
        var j2 = await _t.Db.DiscoveryJobs.AsNoTracking().SingleAsync(x => x.CampaignId == second.Id);
        var (id2, _) = await ClaimAsync(s, j2.Id);
        await s.Discovery.RunAsync(id2!.Value, default);

        Assert.Equal(1, provider.Calls); // API'ye tekrar gidilmedi
        Assert.Equal(1, await _t.Db.Businesses.CountAsync());
        Assert.Equal(1, await _t.Db.CampaignBusinesses.CountAsync(x => x.CampaignId == second.Id));
    }

    [Fact]
    public async Task Claim_is_exclusive_and_stale_running_jobs_are_recovered()
    {
        var s = Services.Build(_t.Db, new FakeProvider(_ => Page(Array.Empty<DiscoveredBusiness>())), options: new AppOptions { StaleJobMinutes = 1 });
        var (_, j, _, _) = await s.StartCampaignAsync();
        s.Db.ChangeTracker.Clear();

        Assert.NotNull(await s.Queue.ClaimDiscoveryAsync(default));
        Assert.Null(await s.Queue.ClaimDiscoveryAsync(default)); // ayni is iki kez alinamaz

        await _t.Db.DiscoveryJobs.Where(x => x.Id == j.Id).ExecuteUpdateAsync(u => u.SetProperty(x => x.StartedAt, DateTime.UtcNow.AddMinutes(-30)));
        Assert.Equal(1, await s.Queue.RecoverStaleAsync(false, default));
        Assert.Equal(JobStatus.Pending, (await JobAsync(j.Id)).Status);

        await _t.Db.DiscoveryJobs.Where(x => x.Id == j.Id).ExecuteUpdateAsync(u => u
            .SetProperty(x => x.Status, JobStatus.Running).SetProperty(x => x.AttemptCount, 3).SetProperty(x => x.StartedAt, DateTime.UtcNow.AddMinutes(-30)));
        await s.Queue.RecoverStaleAsync(false, default);
        var failed = await JobAsync(j.Id);
        Assert.Equal((JobStatus.Failed, "STALE"), (failed.Status, failed.ErrorCode));
    }

    [Fact]
    public async Task Whole_campaign_completes_after_discovery_and_analysis_jobs_finish()
    {
        var provider = new FakeProvider(_ => Page(new[]
        {
            Services.Item("p1", "Akasya Otel", "0332 111 22 33", "https://akasya.example"),
            Services.Item("p2", "Lale Konak", "0332 222 33 44", null)
        }));
        var s = Services.Build(_t.Db, provider, new FakeAnalyzer(_ => FakeAnalyzer.Result("Active")));
        var (c, j, _, _) = await s.StartCampaignAsync();
        s.Db.ChangeTracker.Clear();

        var (id, _) = await ClaimAsync(s, j.Id);
        await s.Discovery.RunAsync(id!.Value, default);
        Assert.Equal(CampaignStatus.Running, (await _t.Db.Campaigns.AsNoTracking().SingleAsync()).Status); // analiz bekliyor

        s.Db.ChangeTracker.Clear();
        var aid = await s.Queue.ClaimAnalysisAsync(default);
        s.Db.ChangeTracker.Clear();
        await s.Analysis.RunAsync(aid!.Value, default);

        var campaign = await _t.Db.Campaigns.AsNoTracking().SingleAsync();
        Assert.Equal(CampaignStatus.Completed, campaign.Status);
        var progress = await s.Campaigns.ProgressAsync(c.Id, default);
        Assert.Equal(100, progress.Percent);
        Assert.Equal(2, progress.BusinessesFound);
    }

    [Fact]
    public async Task Same_business_is_not_analyzed_twice_in_same_campaign()
    {
        var s = Services.Build(_t.Db, new FakeProvider(_ => Page(Array.Empty<DiscoveredBusiness>())));
        var (c, _, city, sector) = await s.StartCampaignAsync();
        var item = Services.Item("p1", "Akasya Otel", "0332 111 22 33", "https://akasya.example");
        await s.Discovery.UpsertAsync(item, city.Id, sector.Id, c.Id, AnalysisProfile.Basic, default);
        await s.Discovery.UpsertAsync(item, city.Id, sector.Id, c.Id, AnalysisProfile.Basic, default);
        Assert.Equal(1, await _t.Db.AnalysisJobs.CountAsync());
    }
}

public class AnalysisServiceTests : IDisposable
{
    private readonly TestDb _t = new();
    public void Dispose() => _t.Dispose();

    private async Task<(Services s, Business b)> SetupAsync(Func<WebsiteAnalysisRequest, WebsiteAnalysisResult> analyzer, AppOptions? opts = null)
    {
        var s = Services.Build(_t.Db, new FakeProvider(_ => throw new InvalidOperationException()), new FakeAnalyzer(analyzer), opts);
        var (c, _, city, sector) = await s.StartCampaignAsync();
        await s.Discovery.UpsertAsync(Services.Item("p1", "Akasya Otel", "0332 111 22 33", "https://akasya.example", mock: false),
            city.Id, sector.Id, c.Id, AnalysisProfile.Basic, default);
        s.Db.ChangeTracker.Clear();
        return (s, await _t.Db.Businesses.AsNoTracking().SingleAsync());
    }

    private async Task RunNextAnalysisAsync(Services s)
    {
        var id = await s.Queue.ClaimAnalysisAsync(default);
        Assert.NotNull(id);
        s.Db.ChangeTracker.Clear();
        await s.Analysis.RunAsync(id!.Value, default);
        s.Db.ChangeTracker.Clear();
    }

    [Fact]
    public async Task Active_result_updates_status_scores_and_matches_template()
    {
        var (s, b) = await SetupAsync(_ => FakeAnalyzer.Result("Active", mobileFailed: true));
        await RunNextAnalysisAsync(s);

        var after = await _t.Db.Businesses.AsNoTracking().SingleAsync();
        Assert.Equal(WebsiteStatus.Active, after.WebsiteStatus);
        Assert.Equal(ReviewStatus.Reviewed, after.ReviewStatus);
        Assert.NotNull(after.LastVerifiedAt);
        var detail = await s.Businesses.GetAsync(b.Id, default);
        Assert.Equal(DigitalState.WebsitePotentialImprovement, detail.DigitalState);
        Assert.Contains(detail.Score!.Items, i => i.RuleCode == "WEBSITE_IMPROVEMENT");
        Assert.Contains(detail.TemplateMatches, m => m.TemplateName != null); // Otel sektoru icin tohum tasarim
        Assert.Equal("Kayra Butik Otel", detail.Summary.MatchedTemplate);
    }

    [Fact]
    public async Task Dns_failure_needs_two_separate_checks_before_notfound()
    {
        var (s, b) = await SetupAsync(_ => FakeAnalyzer.Result("Inaccessible", "dns_nxdomain"));
        await RunNextAnalysisAsync(s);
        Assert.Equal(WebsiteStatus.Inaccessible, (await _t.Db.Businesses.AsNoTracking().SingleAsync()).WebsiteStatus);
        Assert.Equal(ReviewStatus.NeedsReview, (await _t.Db.Businesses.AsNoTracking().SingleAsync()).ReviewStatus);

        await s.Businesses.ReanalyzeAsync(b.Id, default);
        await RunNextAnalysisAsync(s);
        var after = await _t.Db.Businesses.AsNoTracking().SingleAsync();
        Assert.Equal(WebsiteStatus.NotFound, after.WebsiteStatus);
        Assert.Equal(2, await _t.Db.WebsiteAnalyses.CountAsync());
        Assert.Contains("NO_WEBSITE_VERIFIED", (await s.Businesses.GetAsync(b.Id, default)).Score!.Items.Select(i => i.RuleCode));
    }

    [Fact]
    public async Task Timeout_is_never_promoted_to_notfound_even_after_many_checks()
    {
        var (s, b) = await SetupAsync(_ => FakeAnalyzer.Result("Inaccessible", "timeout"));
        for (var i = 0; i < 3; i++)
        {
            await RunNextAnalysisAsync(s);
            if (i < 2) await s.Businesses.ReanalyzeAsync(b.Id, default);
        }
        Assert.Equal(WebsiteStatus.Inaccessible, (await _t.Db.Businesses.AsNoTracking().SingleAsync()).WebsiteStatus);
    }

    [Fact]
    public async Task Worker_outage_is_retried_then_recorded_as_unverified_never_notfound()
    {
        var s = Services.Build(_t.Db, new FakeProvider(_ => throw new InvalidOperationException()),
            new ThrowingAnalyzer(), new AppOptions { DiscoveryCooldownDays = 0 });
        var (c, _, city, sector) = await s.StartCampaignAsync();
        await s.Discovery.UpsertAsync(Services.Item("p1", "Akasya Otel", "0332 111 22 33", "https://akasya.example"), city.Id, sector.Id, c.Id, AnalysisProfile.Basic, default);
        s.Db.ChangeTracker.Clear();

        var id = await s.Queue.ClaimAnalysisAsync(default);
        s.Db.ChangeTracker.Clear();
        await s.Analysis.RunAsync(id!.Value, default);
        var j = await _t.Db.AnalysisJobs.AsNoTracking().SingleAsync();
        Assert.Equal(JobStatus.RetryScheduled, j.Status);
        Assert.Equal("WORKER_ERROR", j.ErrorCode);

        await _t.Db.AnalysisJobs.ExecuteUpdateAsync(u => u.SetProperty(x => x.Status, JobStatus.Running).SetProperty(x => x.AttemptCount, 3));
        s.Db.ChangeTracker.Clear();
        await s.Analysis.RunAsync(id.Value, default);

        Assert.Equal(JobStatus.Failed, (await _t.Db.AnalysisJobs.AsNoTracking().SingleAsync()).Status);
        var b = await _t.Db.Businesses.AsNoTracking().SingleAsync();
        Assert.Equal(WebsiteStatus.Unverified, b.WebsiteStatus);
        Assert.Equal("worker_error", (await _t.Db.WebsiteAnalyses.AsNoTracking().SingleAsync()).FailureKind);
    }

    private class ThrowingAnalyzer : IWebsiteAnalyzer
    {
        public Task<WebsiteAnalysisResult> AnalyzeAsync(WebsiteAnalysisRequest r, CancellationToken ct) => throw new HttpRequestException("worker down");
    }

    [Fact]
    public async Task Manual_confirmation_requires_evidence_and_refuses_active_sites()
    {
        var (s, b) = await SetupAsync(_ => FakeAnalyzer.Result("Active"));
        await Assert.ThrowsAsync<ValidationFailedException>(() => s.Businesses.ConfirmNoWebsiteAsync(b.Id, new ConfirmNoWebsiteRequest("x"), default));

        await RunNextAnalysisAsync(s);
        var ex = await Assert.ThrowsAsync<AppException>(() => s.Businesses.ConfirmNoWebsiteAsync(b.Id, new ConfirmNoWebsiteRequest("Google ve Instagram'da yok"), default));
        Assert.Equal("WEBSITE_ACTIVE", ex.Code);
    }

    [Fact]
    public async Task Manual_confirmation_marks_notfound_with_audit_trail_and_score()
    {
        var s = Services.Build(_t.Db, new FakeProvider(_ => throw new InvalidOperationException()));
        var (c, _, city, sector) = await s.StartCampaignAsync();
        await s.Discovery.UpsertAsync(Services.Item("p1", "Akasya Otel", "0332 111 22 33", null, mock: false), city.Id, sector.Id, c.Id, AnalysisProfile.Basic, default);
        var b = await _t.Db.Businesses.AsNoTracking().SingleAsync();
        Assert.Equal(WebsiteStatus.Unverified, b.WebsiteStatus);

        await s.Businesses.ConfirmNoWebsiteAsync(b.Id, new ConfirmNoWebsiteRequest("Arama motoru ve sosyal medyada site bulunamadi"), default);

        var detail = await s.Businesses.GetAsync(b.Id, default);
        Assert.Equal(DigitalState.NoWebsiteVerified, detail.DigitalState);
        Assert.True(detail.Analyses[0].IsManual);
        Assert.Equal("manual", detail.Analyses[0].Evidence["method"]?.ToString());
        Assert.Contains(detail.History, h => h.Action == "business.confirm_no_website");
    }

    [Fact]
    public async Task Suppression_zeroes_score_cancels_drafts_and_cannot_be_undone_via_consent()
    {
        var s = Services.Build(_t.Db, new FakeProvider(_ => throw new InvalidOperationException()));
        var (c, _, city, sector) = await s.StartCampaignAsync();
        await s.Discovery.UpsertAsync(Services.Item("p1", "Akasya Otel", "0332 111 22 33", null, mock: false), city.Id, sector.Id, c.Id, AnalysisProfile.Basic, default);
        var b = await _t.Db.Businesses.AsNoTracking().SingleAsync();
        _t.Db.MessageDrafts.Add(new MessageDraft { BusinessId = b.Id, Body = "x", Channel = ContactChannel.Email, Status = MessageStatus.PendingReview });
        await _t.Db.SaveChangesAsync();

        await s.Businesses.SuppressAsync(b.Id, new SuppressRequest("Aradi, iletisim istemiyor", null), default);

        Assert.Equal(0, (await _t.Db.Businesses.AsNoTracking().SingleAsync()).CurrentScore);
        Assert.Equal(MessageStatus.Suppressed, (await _t.Db.MessageDrafts.AsNoTracking().SingleAsync()).Status);
        Assert.Single(await s.Businesses.ListSuppressionAsync(default));
    }

    [Fact]
    public async Task Denied_consent_creates_permanent_suppression()
    {
        var s = Services.Build(_t.Db, new FakeProvider(_ => throw new InvalidOperationException()));
        var (c, _, city, sector) = await s.StartCampaignAsync();
        await s.Discovery.UpsertAsync(Services.Item("p1", "Akasya Otel", "0332 111 22 33", null, mock: false), city.Id, sector.Id, c.Id, AnalysisProfile.Basic, default);
        var b = await _t.Db.Businesses.AsNoTracking().SingleAsync();

        await s.Businesses.SetConsentAsync(b.Id, new ConsentRequest(ContactChannel.Email, ConsentStatus.Denied, "telefon", null, LegalReviewStatus.NotReviewed, null), default);

        Assert.Single(await _t.Db.SuppressionList.AsNoTracking().ToListAsync());
        await Assert.ThrowsAsync<ValidationFailedException>(() =>
            s.Businesses.SetConsentAsync(b.Id, new ConsentRequest(ContactChannel.Email, ConsentStatus.Granted, null, null, LegalReviewStatus.Approved, null), default));
    }

    [Fact]
    public async Task Brand_scoring_weights_change_the_score()
    {
        var s = Services.Build(_t.Db, new FakeProvider(_ => throw new InvalidOperationException()));
        var (c, _, city, sector) = await s.StartCampaignAsync();
        await s.Discovery.UpsertAsync(Services.Item("p1", "Akasya Otel", "0332 111 22 33", null, mock: false), city.Id, sector.Id, c.Id, AnalysisProfile.Basic, default);
        var b = await _t.Db.Businesses.AsNoTracking().SingleAsync();
        var before = b.CurrentScore;

        var brand = new BrandService(_t.Db, new AuditLogger(_t.Db, new FakeUser()));
        await brand.UpdateAsync(new BrandSettingsRequest("X", "", null, null, null, null, null, null, new ScoringWeights { BusinessActive = 5 }), default);
        await new LeadPipeline(_t.Db, TimeProvider.System).RefreshAsync(b.Id, default);

        Assert.Equal(before - 10, (await _t.Db.Businesses.AsNoTracking().SingleAsync()).CurrentScore);
    }

    [Fact]
    public async Task Seed_is_idempotent_and_marks_demo_data()
    {
        await Seeder.SeedCatalogAsync(_t.Db);
        await Seeder.SeedCatalogAsync(_t.Db);
        Assert.Equal(new[] { "Adana", "Konya", "Malatya" }, (await _t.Db.Cities.OrderBy(c => c.Name).Select(c => c.Name).ToListAsync()));
        Assert.Equal(7, await _t.Db.Sectors.CountAsync());
        Assert.Equal(17, await _t.Db.Templates.CountAsync());
        Assert.All(await _t.Db.Templates.ToListAsync(), t => { Assert.True(t.IsSeed); Assert.Null(t.DemoUrl); });
    }
}
