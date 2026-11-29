using LeadPlatform.Domain;

namespace LeadPlatform.Application;

// ======================= Mukerrer tespiti =======================

public enum DuplicateDecision { SameBusiness, NeedsReview }

public record NormalizedCandidate(string NormalizedName, string? NormalizedPhone, string? OwnDomain, string? NormalizedAddress);

public record DuplicateMatch(Business Existing, DuplicateDecision Decision, string Reason, double Similarity);

public static class DuplicateDetector
{
    public const double SameNameThreshold = 0.8;
    public const double NameAddressThreshold = 0.9;
    public const double AddressThreshold = 0.8;

    /// <summary>
    /// Sira: telefon, domain, isim+adres benzerligi. Telefon/domain eslesmesi + isim benzerligi yuksekse ayni isletme;
    /// belirsiz durumlar otomatik birlestirilmez, inceleme kuyruguna duser.
    /// </summary>
    public static DuplicateMatch? Evaluate(NormalizedCandidate c, IEnumerable<Business> existing)
    {
        DuplicateMatch? best = null;
        foreach (var b in existing)
        {
            var nameSim = TextNormalizer.Similarity(c.NormalizedName, b.NormalizedName);
            var phoneMatch = c.NormalizedPhone != null && b.NormalizedPhone == c.NormalizedPhone;
            var domainMatch = c.OwnDomain != null && b.WebsiteKind == WebsiteKind.Own && b.WebsiteDomain == c.OwnDomain;

            DuplicateMatch? m = null;
            if ((phoneMatch || domainMatch) && nameSim >= SameNameThreshold)
                m = new(b, DuplicateDecision.SameBusiness, phoneMatch ? "phone+name" : "domain+name", nameSim);
            else if (phoneMatch || domainMatch)
                m = new(b, DuplicateDecision.NeedsReview, phoneMatch ? "phone_match_name_differs" : "domain_match_name_differs", nameSim);
            else
            {
                var addrSim = TextNormalizer.Similarity(c.NormalizedAddress, TextNormalizer.NormalizeName(b.Address));
                if (nameSim >= NameAddressThreshold && addrSim >= AddressThreshold)
                    m = new(b, DuplicateDecision.NeedsReview, "name_address_similar", (nameSim + addrSim) / 2);
            }

            if (m is null) continue;
            if (best is null || (m.Decision == DuplicateDecision.SameBusiness && best.Decision != DuplicateDecision.SameBusiness)
                || (m.Decision == best.Decision && m.Similarity > best.Similarity))
                best = m;
        }
        return best;
    }
}

// ======================= Web sitesi durum politikasi =======================

public record StatusDecision(WebsiteStatus Status, string Confidence, List<string> Warnings);

public static class WebsiteStatusPolicy
{
    private static readonly HashSet<string> GoneKinds = new() { "dns_nxdomain", "http_404", "http_410" };
    private static readonly HashSet<string> UndecidableKinds = new() { "blocked_captcha", "robots_disallowed", "blocked_ssrf", "invalid_url", "login_wall" };

    /// <summary>
    /// Isci sonucunu nihai duruma cevirir. NotFound yalnizca birbirinden en az minGap ayrik,
    /// ardisik ve ayni turde (DNS yok / 404 / 410) kontrollerle verilir. Tek gozlem Inaccessible kalir.
    /// </summary>
    public static StatusDecision Decide(
        WebsiteAnalysisResult result, IReadOnlyList<WebsiteAnalysis> previousNewestFirst,
        int minConfirmations, TimeSpan minGap, DateTime now)
    {
        var warnings = result.Warnings.ToList();
        switch (result.Status)
        {
            case "Active":
                return new(WebsiteStatus.Active, result.Confidence, warnings);
            case "Inaccessible":
                break;
            default:
                return new(WebsiteStatus.Unverified, "Low", warnings);
        }

        var kind = result.FailureKind ?? "";
        if (UndecidableKinds.Contains(kind))
        {
            warnings.Add($"Kontrol tamamlanamadi ({kind}); manuel inceleme gerekli.");
            return new(WebsiteStatus.Unverified, "Low", warnings);
        }

        if (!GoneKinds.Contains(kind))
            return new(WebsiteStatus.Inaccessible, "Medium", warnings);

        var confirmations = 1;
        var last = now;
        foreach (var prev in previousNewestFirst.Where(p => !p.IsManual).OrderByDescending(p => p.CheckedAt))
        {
            if (prev.Status is WebsiteStatus.Inaccessible or WebsiteStatus.NotFound
                && prev.FailureKind != null && GoneKinds.Contains(prev.FailureKind))
            {
                if (last - prev.CheckedAt >= minGap) { confirmations++; last = prev.CheckedAt; }
            }
            else break;
        }

        if (confirmations >= minConfirmations)
        {
            warnings.Add($"Site {confirmations} ayri kontrolde bulunamadi.");
            return new(WebsiteStatus.NotFound, "High", warnings);
        }

        warnings.Add("Ilk gozlem: site bulunamadi; kesin sonuc icin tekrar kontrol bekleniyor.");
        return new(WebsiteStatus.Inaccessible, "Medium", warnings);
    }
}

// ======================= Dijital durum (Bolum 9) =======================

public enum DigitalState
{
    NoWebsiteEvidence, NoWebsiteVerified, WebsiteActive, WebsiteInaccessible,
    WebsiteNeedsReview, WebsitePotentialImprovement, NotEnoughData
}

public static class DigitalStateResolver
{
    private static readonly HashSet<string> ImprovementWarnings = new() { "stale_content_suspected", "broken_links", "slow_load" };

    public static List<string> ImprovementSignals(WebsiteAnalysis? a)
    {
        var s = new List<string>();
        if (a is null || a.Status != WebsiteStatus.Active) return s;
        if (a.MobileViewportStatus == "Failed") s.Add("mobile_issues");
        if (a.HasContactPage == false) s.Add("no_contact_page");
        if (a.HasServicesPage == false) s.Add("no_services_page");
        if (a.HasBookingFlow == false) s.Add("no_booking_flow");
        foreach (var w in Json.StringList(a.WarningsJson).Where(ImprovementWarnings.Contains)) s.Add(w);
        return s;
    }

    public static DigitalState Resolve(Business b, WebsiteAnalysis? latest) => b.WebsiteStatus switch
    {
        WebsiteStatus.NotFound => DigitalState.NoWebsiteVerified,
        WebsiteStatus.Active => ImprovementSignals(latest).Count > 0 ? DigitalState.WebsitePotentialImprovement : DigitalState.WebsiteActive,
        WebsiteStatus.Inaccessible => DigitalState.WebsiteInaccessible,
        WebsiteStatus.Unverified => b.WebsiteKind == WebsiteKind.Own ? DigitalState.WebsiteNeedsReview : DigitalState.NoWebsiteEvidence,
        _ => DigitalState.NotEnoughData
    };
}

// ======================= Lead puanlama =======================

public class ScoringWeights
{
    public int WebsiteNotFoundVerified { get; set; } = 30;
    public int WebsiteImprovement { get; set; } = 10;
    public int BusinessActive { get; set; } = 15;
    public int PublicContact { get; set; } = 15;
    public int TemplateAvailable { get; set; } = 15;
    public int DataVerified { get; set; } = 10;
    public int SocialOnly { get; set; } = 10;
    public int DuplicateConflict { get; set; } = -20;
}

public record ScoreItem(string RuleCode, int Points, string Explanation);
public record ScoreInput(Business Business, WebsiteAnalysis? Analysis, bool TemplateAvailable, bool HasPublicContact, bool Suppressed, bool ConsentCleared);
public record ScoreResult(int Total, IReadOnlyList<ScoreItem> Items, bool SendingBlocked, string Version);

public static class LeadScoring
{
    public const string Version = "rules-v1";

    public static ScoreResult Evaluate(ScoreInput i, ScoringWeights w)
    {
        var items = new List<ScoreItem>();
        var b = i.Business;

        if (i.Suppressed)
        {
            items.Add(new("SUPPRESSED", -100, "Iletisim istemeyen isletme (suppression listesinde); puanlama disi."));
            return new(0, items, true, Version);
        }

        if (b.WebsiteStatus == WebsiteStatus.NotFound)
            items.Add(new("NO_WEBSITE_VERIFIED", w.WebsiteNotFoundVerified, "Web sitesi tekrarlanabilir kanitla bulunamadi / manuel dogrulandi."));
        else if (b.WebsiteKind == WebsiteKind.SocialOnly && b.WebsiteStatus == WebsiteStatus.Unverified)
            items.Add(new("SOCIAL_ONLY", w.SocialOnly, "Yalnizca sosyal medya/liste profili var; kendi web sitesi kaniti yok (dogrulanmadi)."));

        var signals = DigitalStateResolver.ImprovementSignals(i.Analysis);
        if (b.WebsiteStatus == WebsiteStatus.Active && signals.Count > 0)
            items.Add(new("WEBSITE_IMPROVEMENT", w.WebsiteImprovement, $"Iyilestirme sinyalleri: {string.Join(", ", signals)} (inceleme sinyali, kesin hukum degil)."));

        if (b.IsOperational)
            items.Add(new("BUSINESS_ACTIVE", w.BusinessActive, "Kaynak isletmeyi aktif olarak bildiriyor."));

        if (i.HasPublicContact)
            items.Add(new("PUBLIC_CONTACT", w.PublicContact, "Kamuya acik is iletisim kanali mevcut."));

        if (i.TemplateAvailable)
            items.Add(new("TEMPLATE_AVAILABLE", w.TemplateAvailable, "Sektor icin aktif hazir tasarim mevcut."));

        if (b.LastVerifiedAt != null && !string.IsNullOrWhiteSpace(b.Address) &&
            (!string.IsNullOrWhiteSpace(b.PublicPhone) || !string.IsNullOrWhiteSpace(b.WebsiteUrl)))
            items.Add(new("DATA_VERIFIED", w.DataVerified, "Isletme bilgileri yeterince dogrulanmis."));

        if (b.ConflictFlags > 0)
            items.Add(new("DUPLICATE_CONFLICT", w.DuplicateConflict, "Mukerrer/celiskili kayit suphesi var."));

        // Bilgilendirici: gonderim engeli puanla asilmaz.
        var blocked = !i.ConsentCleared;
        if (blocked)
            items.Add(new("CONSENT_NOT_CLEARED", 0, "Iletisim izni/yasal uygunluk belirsiz: gonderim engelli (puanla asilamaz)."));

        var total = Math.Clamp(items.Sum(x => x.Points), 0, 100);
        return new(total, items, blocked, Version);
    }
}

// ======================= Sablon eslestirme =======================

public record TemplateCandidate(Template Template, double Score, string Reason);

public static class TemplateMatching
{
    public static List<TemplateCandidate> Rank(Guid? sectorId, IEnumerable<Template> activeTemplates)
    {
        if (sectorId is null) return new();
        var list = activeTemplates
            .Where(t => t.IsActive && t.SectorId == sectorId)
            .OrderBy(t => t.Variant == "main" ? 0 : 1)
            .ThenBy(t => t.Name)
            .ToList();
        return list.Select((t, idx) => new TemplateCandidate(
            t, Math.Round(Math.Max(0.5, 1.0 - 0.1 * idx), 2),
            t.Variant == "main" ? "Sektor eslesti (ana demo)." : "Sektor eslesti (varyasyon).")).ToList();
    }
}
