using System.Net.Http.Json;
using System.Text;
using System.Text.Json;
using LeadPlatform.Application;
using LeadPlatform.Domain;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;

namespace LeadPlatform.Infrastructure.Providers;

// ======================= Web sitesi analizi =======================

public class BrowserWorkerOptions
{
    public const string Section = "BrowserWorker";
    public string BaseUrl { get; set; } = "http://localhost:8001";
    public string SharedSecret { get; set; } = "";
    public int TimeoutSeconds { get; set; } = 120;
}

/// <summary>Python Playwright iscisine HTTP ile baglanir. Is mantigi (durum karari) backend'de kalir.</summary>
public class HttpBrowserWorkerClient(HttpClient http, IOptions<BrowserWorkerOptions> options) : IWebsiteAnalyzer
{
    public async Task<WebsiteAnalysisResult> AnalyzeAsync(WebsiteAnalysisRequest r, CancellationToken ct)
    {
        using var req = new HttpRequestMessage(HttpMethod.Post, $"{options.Value.BaseUrl.TrimEnd('/')}/analyze");
        if (!string.IsNullOrEmpty(options.Value.SharedSecret)) req.Headers.Add("X-Worker-Token", options.Value.SharedSecret);
        req.Content = JsonContent.Create(new { businessId = r.BusinessId, websiteUrl = r.WebsiteUrl, analysisProfile = r.Profile.ToString().ToLowerInvariant() });
        using var resp = await http.SendAsync(req, ct);
        resp.EnsureSuccessStatusCode();
        var w = await resp.Content.ReadFromJsonAsync<WorkerResponse>(Json.Options, ct) ?? throw new InvalidOperationException("Bos worker yaniti.");
        return new WebsiteAnalysisResult(
            w.Status ?? "Unverified", w.FinalUrl, w.HttpStatusCode, w.Title, w.MetaDescription, w.HasContactPage, w.HasServicesPage,
            w.HasAboutPage, w.HasBookingFlow, w.MobileViewportCheck ?? "NotChecked", w.FailureKind, w.Confidence ?? "Low",
            w.Warnings ?? new(), w.Evidence ?? new Dictionary<string, object?>(), w.AnalyzerVersion ?? "browser-worker",
            false, w.CheckedAt ?? DateTime.UtcNow);
    }

    private class WorkerResponse
    {
        public string? Status { get; set; }
        public string? FinalUrl { get; set; }
        public int? HttpStatusCode { get; set; }
        public string? Title { get; set; }
        public string? MetaDescription { get; set; }
        public bool? HasContactPage { get; set; }
        public bool? HasServicesPage { get; set; }
        public bool? HasAboutPage { get; set; }
        public bool? HasBookingFlow { get; set; }
        public string? MobileViewportCheck { get; set; }
        public string? FailureKind { get; set; }
        public string? Confidence { get; set; }
        public List<string>? Warnings { get; set; }
        public Dictionary<string, object?>? Evidence { get; set; }
        public string? AnalyzerVersion { get; set; }
        public DateTime? CheckedAt { get; set; }
    }
}

/// <summary>Ag'a cikmadan deterministik ornek sonuc uretir (IsMock=true).</summary>
public class MockWebsiteAnalyzer : IWebsiteAnalyzer
{
    public Task<WebsiteAnalysisResult> AnalyzeAsync(WebsiteAnalysisRequest r, CancellationToken ct)
    {
        var domain = TextNormalizer.ExtractDomain(r.WebsiteUrl) ?? "";
        var h = StableHash.Of(domain);
        var bucket = (int)(h % 10);
        var now = DateTime.UtcNow;
        var evidence = new Dictionary<string, object?> { ["mock"] = true, ["domain"] = domain };
        const string ver = "mock-analyzer-1";

        WebsiteAnalysisResult Fail(string kind, string status = "Inaccessible", int? code = null, string conf = "Medium") =>
            new(status, null, code, null, null, null, null, null, null, "NotChecked", kind, conf,
                new[] { "Mock sonuc: gercek bir kontrol yapilmadi." }, evidence, ver, true, now);

        return Task.FromResult(bucket switch
        {
            5 => Fail("dns_nxdomain"),
            6 => Fail("http_404", code: 404),
            7 => Fail("timeout"),
            8 => Fail("blocked_captcha", "Unverified", 403, "Low"),
            _ => new WebsiteAnalysisResult(
                "Active", r.WebsiteUrl.TrimEnd('/') + "/", 200, $"{domain} | Ana Sayfa", null,
                h % 2 == 0, h % 4 != 0, h % 3 != 0, h % 5 == 0,
                r.Profile == AnalysisProfile.Basic ? "NotChecked" : (h % 3 == 0 ? "Failed" : "Passed"),
                null, "Medium",
                new[] { "Mock sonuc: gercek bir kontrol yapilmadi." }, evidence, ver, true, now)
        });
    }
}

// ======================= AI taslak =======================

/// <summary>AI saglayicisi kullanilmadan, dogrulanmis verilerden sablonla taslak uretir.</summary>
public class TemplateDraftGenerator : IDraftGenerator
{
    public string Name => "template-mock";
    public const string Prompt = "draft-template-v1";

    public Task<DraftOutput> GenerateAsync(DraftContext c, CancellationToken ct)
    {
        var facts = new List<string> { "business_name", "sector", "city" };
        var claims = new List<string> { "business_name", "sector", "city" };
        var sb = new StringBuilder();
        sb.AppendLine($"Merhaba {c.Business.Name} ekibi,");
        sb.AppendLine();
        if (!string.IsNullOrWhiteSpace(c.Brand.Intro)) { sb.AppendLine(c.Brand.Intro.Trim()); sb.AppendLine(); }

        var improve = DigitalStateResolver.ImprovementSignals(c.Analysis);
        var realAnalysis = c.Analysis is { IsMock: false } && !c.Business.IsMock && c.Analysis.Status != WebsiteStatus.Pending;
        switch (c.Business.WebsiteStatus)
        {
            case WebsiteStatus.NotFound:
                sb.AppendLine($"{c.CityName} bolgesinde {c.SectorName.ToLowerInvariant()} alaninda hizmet veren isletmenizi kamuya acik kaynaklarda arastirirken size ait calisan bir web sitesi bulamadik. Bu konuda yanilmis olabiliriz; varsa lutfen bildirin.");
                claims.Add("website_status"); facts.Add("website_not_found_verified");
                break;
            case WebsiteStatus.Active when realAnalysis && improve.Count > 0:
                sb.AppendLine("Web sitenizi kamuya acik sayfa kontrolumuzde bazi noktalarin gelistirilebilecegini gorduk (ornegin mobil uyum veya iletisim sayfasi).");
                claims.Add("website_analysis"); facts.Add("website_improvement_signals");
                break;
            default:
                sb.AppendLine($"{c.SectorName} alaninda calisan isletmeler icin hazirladigimiz web sitesi tasarimlarini sizinle paylasmak isteriz.");
                break;
        }
        sb.AppendLine();

        string? demo = null;
        Guid? templateId = c.Template?.Id;
        if (c.Template is not null)
        {
            sb.AppendLine($"Sektorunuze uygun hazir tasarimimiz: {c.Template.Name}.");
            claims.Add("template");
            if (c.IncludeDemoUrl && !string.IsNullOrWhiteSpace(c.Template.DemoUrl))
            {
                demo = c.Template.DemoUrl;
                sb.AppendLine($"Ornek: {demo}");
            }
            sb.AppendLine();
        }
        sb.AppendLine("Uygun olursa kisa bir gorusme icin donus yapabilirsiniz.");
        if (!string.IsNullOrWhiteSpace(c.Brand.Signature)) { sb.AppendLine(); sb.Append(c.Brand.Signature.Trim()); }
        else if (!string.IsNullOrWhiteSpace(c.Brand.BrandName)) { sb.AppendLine(); sb.Append(c.Brand.BrandName.Trim()); }

        var subject = c.Channel == ContactChannel.Email ? $"{c.Business.Name} icin web sitesi hakkinda" : null;
        return Task.FromResult(new DraftOutput(subject, sb.ToString().Trim(), facts, claims, templateId, demo, true,
            new[] { "Sablon tabanli taslak; AI kullanilmadi. Gondermeden once duzenleyin ve onaylayin." }, Prompt, "template-mock-v1"));
    }
}

public class LlmOptions
{
    public const string Section = "Llm";
    public string Provider { get; set; } = "mock";
    public string ApiKey { get; set; } = "";
    public string Model { get; set; } = "claude-sonnet-5-5";
    public string BaseUrl { get; set; } = "https://api.anthropic.com";
}

/// <summary>Saglayicidan bagimsiz LLM istemcisi.</summary>
public interface ILlmClient
{
    string ModelName { get; }
    Task<string> CompleteAsync(string system, string user, CancellationToken ct);
}

public class AnthropicLlmClient(HttpClient http, IOptions<LlmOptions> options) : ILlmClient
{
    public string ModelName => options.Value.Model;

    public async Task<string> CompleteAsync(string system, string user, CancellationToken ct)
    {
        using var req = new HttpRequestMessage(HttpMethod.Post, $"{options.Value.BaseUrl.TrimEnd('/')}/v1/messages");
        req.Headers.Add("x-api-key", options.Value.ApiKey);
        req.Headers.Add("anthropic-version", "2023-06-01");
        req.Content = JsonContent.Create(new
        {
            model = options.Value.Model, max_tokens = 1024, system,
            messages = new[] { new { role = "user", content = user } }
        });
        using var resp = await http.SendAsync(req, ct);
        resp.EnsureSuccessStatusCode();
        using var doc = JsonDocument.Parse(await resp.Content.ReadAsStringAsync(ct));
        var sb = new StringBuilder();
        foreach (var block in doc.RootElement.GetProperty("content").EnumerateArray())
            if (block.TryGetProperty("text", out var t)) sb.Append(t.GetString());
        return sb.ToString();
    }
}

/// <summary>
/// LLM tabanli taslak. Modele yalnizca dogrulanmis alanlar verilir; cikti JSON semasiyla dogrulanir.
/// Iddia dogrulamasi ayrica DraftService'te (DraftClaimsValidator) yapilir.
/// </summary>
public class LlmDraftGenerator(ILlmClient llm, ILogger<LlmDraftGenerator> log) : IDraftGenerator
{
    public string Name => "llm";
    public const string Prompt = "draft-llm-v1";

    public async Task<DraftOutput> GenerateAsync(DraftContext c, CancellationToken ct)
    {
        var improve = DigitalStateResolver.ImprovementSignals(c.Analysis);
        var realAnalysis = c.Analysis is { IsMock: false } && !c.Business.IsMock;
        var facts = new
        {
            businessName = c.Business.Name, sector = c.SectorName, city = c.CityName,
            websiteStatus = c.Business.WebsiteStatus.ToString(),
            analysisPerformed = realAnalysis, improvementSignals = realAnalysis ? improve : new List<string>(),
            template = c.Template?.Name, demoUrl = c.IncludeDemoUrl ? c.Template?.DemoUrl : null,
            brand = new { c.Brand.BrandName, c.Brand.Intro, services = Json.StringList(c.Brand.ServicesJson), c.Brand.Tone, c.Brand.Signature },
            channel = c.Channel.ToString(), maxLength = c.MaxLength
        };
        const string system =
            "Turkce B2B web tasarim teklifi taslagi yaz. YALNIZCA verilen alanlari kullan. Kurallar: " +
            "websiteStatus NotFound degilse 'web siteniz yok' deme; analysisPerformed false ise 'sitenizi inceledik' deme; " +
            "fiyat, indirim, referans, basari orani, garanti yazma; verilmeyen URL yazma; baskici dil kullanma. " +
            "Yalnizca su JSON'u dondur: {\"subject\":string|null,\"message\":string,\"personalizationFacts\":string[],\"claimsUsed\":string[]}";
        var text = await llm.CompleteAsync(system, Json.Serialize(facts), ct);
        var start = text.IndexOf('{'); var end = text.LastIndexOf('}');
        if (start < 0 || end <= start) throw new InvalidOperationException("LLM gecerli JSON dondurmedi.");
        var parsed = JsonSerializer.Deserialize<LlmDraft>(text[start..(end + 1)], Json.Options)
                     ?? throw new InvalidOperationException("LLM cevabi cozulemedi.");
        if (string.IsNullOrWhiteSpace(parsed.Message)) throw new InvalidOperationException("LLM bos mesaj dondurdu.");
        log.LogInformation("LLM taslagi uretildi, model={Model}", llm.ModelName);
        return new DraftOutput(parsed.Subject, parsed.Message.Trim(), parsed.PersonalizationFacts ?? new(), parsed.ClaimsUsed ?? new(),
            c.Template?.Id, facts.demoUrl, true, new[] { "AI taslagi; gondermeden once kontrol edin." }, Prompt, llm.ModelName);
    }

    private class LlmDraft
    {
        public string? Subject { get; set; }
        public string? Message { get; set; }
        public List<string>? PersonalizationFacts { get; set; }
        public List<string>? ClaimsUsed { get; set; }
    }
}

// ======================= Gonderim kanali =======================

/// <summary>Hicbir yere gercek mesaj gondermez; uctan uca akis testleri icindir.</summary>
public class MockOutreachChannel(ILogger<MockOutreachChannel> log) : IOutreachChannel
{
    public string Name => "mock";
    public bool Supports(ContactChannel channel) => true;

    public Task<SendResult> SendAsync(ApprovedMessage message, CancellationToken ct)
    {
        log.LogInformation("MOCK gonderim (gercek teslimat yok) draft={DraftId}", message.DraftId);
        return Task.FromResult(new SendResult(true, $"mock-{Guid.NewGuid():N}", null, null));
    }
}
