using System.Text;
using LeadPlatform.Domain;

namespace LeadPlatform.Application;

/// <summary>Isim, telefon, URL normalizasyonu ve benzerlik hesaplari (saf fonksiyonlar).</summary>
public static class TextNormalizer
{
    private static readonly string[] NoiseWords =
    {
        "ltd", "sti", "as", "san", "tic", "limited", "sirketi", "anonim", "ve", "ticaret", "sanayi"
    };

    private static readonly string[] SocialOrListingHosts =
    {
        "instagram.com", "facebook.com", "fb.com", "fb.me", "linktr.ee", "tiktok.com", "twitter.com", "x.com",
        "youtube.com", "youtu.be", "wa.me", "whatsapp.com", "g.page", "business.site", "sites.google.com",
        "tripadvisor.com", "tripadvisor.com.tr", "booking.com", "yandex.com", "foursquare.com",
        "sahibinden.com", "yemeksepeti.com", "getir.com", "linkedin.com", "pinterest.com"
    };

    public static string FoldTurkish(string input)
    {
        var sb = new StringBuilder(input.Length);
        foreach (var ch in input)
        {
            sb.Append(ch switch
            {
                'İ' or 'I' or 'ı' => 'i',
                'Ç' or 'ç' => 'c',
                'Ğ' or 'ğ' => 'g',
                'Ö' or 'ö' => 'o',
                'Ş' or 'ş' => 's',
                'Ü' or 'ü' => 'u',
                _ => char.ToLowerInvariant(ch)
            });
        }
        return sb.ToString();
    }

    public static string NormalizeName(string? name)
    {
        if (string.IsNullOrWhiteSpace(name)) return "";
        var folded = FoldTurkish(name).Replace(".", ""); // A.S. -> as, Ltd. -> ltd
        var sb = new StringBuilder(folded.Length);
        foreach (var ch in folded)
            sb.Append(char.IsLetterOrDigit(ch) ? ch : ' ');
        var tokens = sb.ToString().Split(' ', StringSplitOptions.RemoveEmptyEntries)
            .Where(t => !NoiseWords.Contains(t));
        return string.Join(' ', tokens);
    }

    /// <summary>Turkiye numaralarini +90XXXXXXXXXX bicimine cevirir. Gecersizse null.</summary>
    public static string? NormalizePhone(string? raw)
    {
        if (string.IsNullOrWhiteSpace(raw)) return null;
        var digits = new string(raw.Where(char.IsDigit).ToArray());
        if (digits.Length < 7) return null;
        if (digits.StartsWith("0090")) digits = digits[4..];
        else if (digits.StartsWith("90") && digits.Length >= 12) digits = digits[2..];
        else if (digits.StartsWith('0')) digits = digits[1..];
        if (digits.Length == 10) return "+90" + digits;
        return raw.TrimStart().StartsWith('+') ? "+" + digits : digits.Length >= 7 ? "+90" + digits : null;
    }

    public static string? ExtractDomain(string? url)
    {
        if (string.IsNullOrWhiteSpace(url)) return null;
        var candidate = url.Trim();
        if (!candidate.Contains("://")) candidate = "https://" + candidate;
        if (!Uri.TryCreate(candidate, UriKind.Absolute, out var uri)) return null;
        var host = uri.Host.ToLowerInvariant();
        return host.StartsWith("www.") ? host[4..] : host;
    }

    /// <summary>
    /// Kaynakta gelen website alanini siniflandirir. Sosyal medya / liste platformu = SocialOnly
    /// (gercek web sitesi sayilmaz, login duvarli sayfalar taranmaz).
    /// </summary>
    public static (WebsiteKind Kind, string? Url, string? Domain) ClassifyWebsite(string? url)
    {
        if (string.IsNullOrWhiteSpace(url)) return (WebsiteKind.None, null, null);
        var candidate = url.Trim();
        if (!candidate.Contains("://")) candidate = "https://" + candidate;
        if (!Uri.TryCreate(candidate, UriKind.Absolute, out var uri) ||
            (uri.Scheme != Uri.UriSchemeHttp && uri.Scheme != Uri.UriSchemeHttps) || !uri.Host.Contains('.'))
            return (WebsiteKind.None, null, null);

        var domain = ExtractDomain(candidate)!;
        var isSocial = SocialOrListingHosts.Any(h => domain == h || domain.EndsWith("." + h));
        return (isSocial ? WebsiteKind.SocialOnly : WebsiteKind.Own, candidate, domain);
    }

    public static string Slugify(string name)
    {
        var folded = FoldTurkish(name);
        var sb = new StringBuilder();
        foreach (var ch in folded) sb.Append(char.IsLetterOrDigit(ch) ? ch : '-');
        return string.Join('-', sb.ToString().Split('-', StringSplitOptions.RemoveEmptyEntries));
    }

    /// <summary>0..1 arasi benzerlik (Levenshtein tabanli, normalize edilmis metinler uzerinde).</summary>
    public static double Similarity(string? a, string? b)
    {
        if (string.IsNullOrEmpty(a) || string.IsNullOrEmpty(b)) return 0;
        if (a == b) return 1;
        var max = Math.Max(a.Length, b.Length);
        return 1.0 - (double)Levenshtein(a, b) / max;
    }

    public static double TokenSimilarity(string? a, string? b)
    {
        var ta = (a ?? "").Split(' ', StringSplitOptions.RemoveEmptyEntries).ToHashSet();
        var tb = (b ?? "").Split(' ', StringSplitOptions.RemoveEmptyEntries).ToHashSet();
        if (ta.Count == 0 || tb.Count == 0) return 0;
        var inter = ta.Intersect(tb).Count();
        return (double)inter / ta.Union(tb).Count();
    }

    private static int Levenshtein(string s, string t)
    {
        var prev = new int[t.Length + 1];
        var curr = new int[t.Length + 1];
        for (var j = 0; j <= t.Length; j++) prev[j] = j;
        for (var i = 1; i <= s.Length; i++)
        {
            curr[0] = i;
            for (var j = 1; j <= t.Length; j++)
            {
                var cost = s[i - 1] == t[j - 1] ? 0 : 1;
                curr[j] = Math.Min(Math.Min(curr[j - 1] + 1, prev[j] + 1), prev[j - 1] + cost);
            }
            (prev, curr) = (curr, prev);
        }
        return prev[t.Length];
    }
}
