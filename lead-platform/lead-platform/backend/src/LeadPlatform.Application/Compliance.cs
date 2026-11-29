using System.Text.RegularExpressions;
using LeadPlatform.Domain;

namespace LeadPlatform.Application;

// ======================= Uygunluk kapisi =======================

public record ComplianceInput(
    MessageDraft Draft, Business Business,
    IReadOnlyList<ConsentRecord> Consents, IReadOnlyList<SuppressionEntry> Suppressions,
    bool SendingEnabled, bool ChannelAdapterAvailable, bool HasContactForChannel);

public record ComplianceResult(bool Passed, IReadOnlyList<string> Reasons);

public static class ComplianceGate
{
    public static readonly IReadOnlyDictionary<string, string> Messages = new Dictionary<string, string>
    {
        ["SENDING_DISABLED"] = "Gonderim sistem ayarinda kapali (OUTREACH_SENDING_ENABLED=false).",
        ["NOT_APPROVED"] = "Taslak onaylanmamis.",
        ["BODY_CHANGED_AFTER_APPROVAL"] = "Mesaj onaydan sonra degistirilmis; yeniden onay gerekli.",
        ["SUPPRESSED"] = "Isletme iletisim istemeyenler (suppression) listesinde.",
        ["CONSENT_NOT_GRANTED"] = "Bu kanal icin iletisim izni/dayanagi kayitli degil veya reddedilmis.",
        ["LEGAL_REVIEW_PENDING"] = "Yasal dayanak incelemesi onaylanmamis (KVKK / ticari elektronik ileti / IYS).",
        ["IYS_REJECTED"] = "IYS kaydi bu iletisimi engelliyor.",
        ["NO_CONTACT_FOR_CHANNEL"] = "Isletme icin bu kanalda kamuya acik iletisim bilgisi yok.",
        ["NO_CHANNEL_ADAPTER"] = "Bu kanal icin gonderim adaptoru yapilandirilmamis.",
        ["MOCK_BUSINESS"] = "Mock (ornek) isletmeye gonderim yapilamaz.",
        ["CLAIMS_INVALID"] = "Mesaj dogrulanmamis iddialar iceriyor."
    };

    public static ComplianceResult Evaluate(ComplianceInput i)
    {
        var reasons = new List<string>();
        if (!i.SendingEnabled) reasons.Add("SENDING_DISABLED");
        if (i.Business.IsMock) reasons.Add("MOCK_BUSINESS");

        if (i.Draft.Status != MessageStatus.Approved && i.Draft.Status != MessageStatus.Queued)
            reasons.Add("NOT_APPROVED");
        else if (i.Draft.ApprovedBody != i.Draft.Body)
            reasons.Add("BODY_CHANGED_AFTER_APPROVAL");

        if (i.Suppressions.Any(s => s.BusinessId == i.Business.Id && (s.Channel == null || s.Channel == i.Draft.Channel)))
            reasons.Add("SUPPRESSED");

        var consent = i.Consents
            .Where(c => c.BusinessId == i.Business.Id && c.Channel == i.Draft.Channel)
            .OrderByDescending(c => c.CapturedAt ?? c.CreatedAt).FirstOrDefault();
        if (consent is null || consent.ConsentStatus != ConsentStatus.Granted)
            reasons.Add("CONSENT_NOT_GRANTED");
        if (consent is null || consent.LegalBasisReviewStatus != LegalReviewStatus.Approved)
            reasons.Add("LEGAL_REVIEW_PENDING");
        if (consent?.IysStatus is "Rejected" or "Blocked")
            reasons.Add("IYS_REJECTED");

        if (!i.HasContactForChannel) reasons.Add("NO_CONTACT_FOR_CHANNEL");
        if (!i.ChannelAdapterAvailable) reasons.Add("NO_CHANNEL_ADAPTER");

        return new(reasons.Count == 0, reasons.Distinct().ToList());
    }
}

// ======================= Taslak durum makinesi =======================

public static class DraftWorkflow
{
    private static readonly Dictionary<MessageStatus, MessageStatus[]> Allowed = new()
    {
        [MessageStatus.Draft] = new[] { MessageStatus.PendingReview, MessageStatus.Cancelled },
        [MessageStatus.PendingReview] = new[] { MessageStatus.Approved, MessageStatus.Rejected, MessageStatus.Draft, MessageStatus.Cancelled },
        [MessageStatus.Approved] = new[] { MessageStatus.Queued, MessageStatus.Blocked, MessageStatus.Draft, MessageStatus.Cancelled },
        [MessageStatus.Blocked] = new[] { MessageStatus.Draft, MessageStatus.PendingReview, MessageStatus.Cancelled, MessageStatus.Suppressed },
        [MessageStatus.Queued] = new[] { MessageStatus.Sent, MessageStatus.Failed, MessageStatus.Blocked, MessageStatus.Cancelled },
        [MessageStatus.Failed] = new[] { MessageStatus.Queued, MessageStatus.Draft, MessageStatus.Cancelled },
        [MessageStatus.Rejected] = new[] { MessageStatus.Draft },
        [MessageStatus.Sent] = Array.Empty<MessageStatus>(),
        [MessageStatus.Cancelled] = Array.Empty<MessageStatus>(),
        [MessageStatus.Suppressed] = Array.Empty<MessageStatus>()
    };

    public static bool CanTransition(MessageStatus from, MessageStatus to) => Allowed[from].Contains(to);

    public static void Transition(MessageDraft draft, MessageStatus to)
    {
        if (!CanTransition(draft.Status, to))
            throw new AppException("INVALID_TRANSITION", $"Taslak durumu {draft.Status} -> {to} gecisine izin verilmiyor.", 409);
        draft.Status = to;
        draft.UpdatedAt = DateTime.UtcNow;
    }
}

// ======================= AI iddia dogrulama =======================

public record ClaimsValidation(List<string> Errors, List<string> Warnings)
{
    public bool IsValid => Errors.Count == 0;
}

public static class DraftClaimsValidator
{
    public static readonly string[] DefaultBannedPhrases =
    {
        "son sans", "kacirmayin", "garantili", "garanti ediyoruz", "%100", "kesin sonuc", "hemen tikla", "sadece bugun"
    };

    private static readonly Regex NoWebsiteClaim = new(
        @"(web\s*sitesi\w*\s*(yok|bulunmuyor|bulunamadi|mevcut\s*degil))|(sitesi\s*yok)|(siteniz\s*(yok|bulunmuyor))|(olmadigini\s*(fark|gor))",
        RegexOptions.Compiled);
    private static readonly Regex ReviewedClaim = new(
        @"(sitenizi\s*(inceledik|analiz\s*ettik|test\s*ettik|ziyaret\s*ettik))|(inceleme(miz)?de)|(analiz(imiz)?de)",
        RegexOptions.Compiled);
    private static readonly Regex PriceOrDiscount = new(
        @"(\d[\d.,]*\s*(tl|usd|eur)\b)|([₺$€]\s*\d)|(\d\s*[₺$€])|(indirim)|(%\s*\d+)|(\d+\s*%)",
        RegexOptions.Compiled);
    private static readonly Regex Commitment = new(@"(ucretsiz)|(bedava)|(sifir\s*maliyet)|(referans)", RegexOptions.Compiled);
    private static readonly Regex Url = new(@"(https?://[^\s)>\]]+)|(\bwww\.[^\s)>\]]+)", RegexOptions.Compiled | RegexOptions.IgnoreCase);

    public static ClaimsValidation Validate(
        string? subject, string body, Business business, WebsiteAnalysis? analysis,
        IEnumerable<string> allowedUrls, IEnumerable<string> brandBannedPhrases, int? maxLength)
    {
        var errors = new List<string>();
        var warnings = new List<string>();
        var text = TextNormalizer.FoldTurkish($"{subject} {body}");

        if (string.IsNullOrWhiteSpace(body)) errors.Add("EMPTY_BODY: Mesaj govdesi bos.");
        if (maxLength is > 0 && body.Length > maxLength) errors.Add($"TOO_LONG: Mesaj {maxLength} karakter sinirini asiyor.");

        if (NoWebsiteClaim.IsMatch(text) && business.WebsiteStatus != WebsiteStatus.NotFound)
            errors.Add("UNVERIFIED_NO_WEBSITE_CLAIM: 'web siteniz yok' iddiasi yalnizca dogrulanmis (NotFound) durumda kullanilabilir.");

        var analysisIsReal = analysis is { IsMock: false } && analysis.Status != WebsiteStatus.Pending && !business.IsMock;
        if (ReviewedClaim.IsMatch(text) && !analysisIsReal)
            errors.Add("UNPERFORMED_REVIEW_CLAIM: Gercek bir analiz yapilmadan 'sitenizi inceledik' denemez.");

        if (PriceOrDiscount.IsMatch(text))
            errors.Add("UNAPPROVED_PRICE_OR_DISCOUNT: Onaylanmamis fiyat/indirim ifadesi.");
        if (Commitment.IsMatch(text))
            warnings.Add("COMMITMENT_OR_REFERENCE: 'ucretsiz/referans' gibi taahhut ifadeleri var; gercek ve onayli oldugundan emin olun.");

        foreach (var phrase in DefaultBannedPhrases.Concat(brandBannedPhrases.Select(TextNormalizer.FoldTurkish)).Where(p => !string.IsNullOrWhiteSpace(p)))
            if (text.Contains(phrase)) errors.Add($"BANNED_PHRASE: Yasakli ifade: '{phrase}'.");

        var allowed = allowedUrls.Select(NormalizeUrl).Where(u => u != null).ToHashSet();
        foreach (Match m in Url.Matches(body))
        {
            var u = NormalizeUrl(m.Value);
            if (u == null || !allowed.Contains(u))
                errors.Add($"UNAPPROVED_URL: Onayli olmayan baglanti: {m.Value}");
        }
        return new(errors.Distinct().ToList(), warnings);
    }

    public static string? NormalizeUrl(string? raw)
    {
        if (string.IsNullOrWhiteSpace(raw)) return null;
        var s = raw.Trim().TrimEnd('.', ',', ';', ')', '!', '?');
        if (!s.Contains("://")) s = "https://" + s;
        return Uri.TryCreate(s, UriKind.Absolute, out var u) ? (u.Host.ToLowerInvariant() + u.AbsolutePath.TrimEnd('/')) : null;
    }
}
