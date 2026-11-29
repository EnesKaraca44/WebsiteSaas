using System.Net;
using System.Net.Http.Json;
using System.Text.Json;
using System.Text.Json.Serialization;
using LeadPlatform.Application;
using LeadPlatform.Domain;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;

namespace LeadPlatform.Infrastructure.Providers;

public static class StableHash
{
    /// <summary>string.GetHashCode() surece gore degisir; mock verinin deterministik olmasi icin FNV-1a.</summary>
    public static uint Of(string s)
    {
        var h = 2166136261u;
        foreach (var c in s) { h ^= c; h *= 16777619u; }
        return h;
    }
}

/// <summary>Sabit ornek veri. Tum kayitlar IsMock=true; gercek veri gibi sunulmamali.</summary>
public class MockBusinessDiscoveryProvider : IBusinessDiscoveryProvider
{
    public string Name => "mock";
    public bool IsMock => true;
    private const int TotalPerCombination = 25;

    private static readonly string[] Prefixes =
    {
        "Akasya", "Bereket", "Cinar", "Deniz", "Elit", "Fidan", "Gokkusagi", "Hilal", "Isik", "Kardelen", "Lale", "Mavi", "Nil",
        "Olimpos", "Pinar", "Ruya", "Sedir", "Tuna", "Umut", "Vadi", "Yildiz", "Zeytin", "Anadolu", "Bogazici", "Cumhuriyet"
    };

    public Task<DiscoveryPageResult> SearchAsync(DiscoveryQuery q, CancellationToken ct)
    {
        var start = int.TryParse(q.PageToken, out var s) ? s : 0;
        var size = Math.Clamp(q.PageSize, 1, 20);
        var now = DateTime.UtcNow;
        var citySlug = TextNormalizer.Slugify(q.City);
        var sectorSlug = TextNormalizer.Slugify(q.Sector);
        var items = new List<DiscoveredBusiness>();

        for (var i = start; i < Math.Min(start + size, TotalPerCombination); i++)
            items.Add(Build(i, q, citySlug, sectorSlug, now));

        var next = start + size;
        var hasMore = next < TotalPerCombination;
        return Task.FromResult(new DiscoveryPageResult(items, hasMore ? next.ToString() : null, hasMore, Name, now, 1));
    }

    private static DiscoveredBusiness Build(int i, DiscoveryQuery q, string citySlug, string sectorSlug, DateTime now)
    {
        // 22 ve 23. kayitlar kasitli mukerrer: 22 -> #3 ile ayni telefon+benzer isim; 23 -> #5 ile ayni telefon, farkli isim.
        var baseIdx = i == 22 ? 3 : i == 23 ? 5 : i;
        var prefix = Prefixes[baseIdx % Prefixes.Length];
        var name = i == 22 ? $"{prefix} {q.Sector}" + " " : i == 23 ? $"Merkez {q.Sector} Grubu" : $"{prefix} {q.Sector}";
        var phone = PhoneFor(q.City, baseIdx, citySlug, sectorSlug);

        string? website = (baseIdx % 5) switch
        {
            0 or 1 or 4 => $"https://{Slug(prefix)}-{sectorSlug}-{citySlug}.example",
            3 => $"https://www.instagram.com/{Slug(prefix)}{sectorSlug.Replace("-", "")}",
            _ => null
        };
        if (i is 22 or 23) website = null;

        return new DiscoveredBusiness(
            "mock", $"mock:{citySlug}:{sectorSlug}:{i}", name.Trim(), q.Sector, $"{prefix} Mah. {baseIdx + 1}. Sk. No:{baseIdx + 3}, {q.City}",
            phone, website, $"https://maps.example/mock/{citySlug}/{sectorSlug}/{i}", true, true, now);
    }

    private static string Slug(string s) => TextNormalizer.Slugify(s);

    private static string PhoneFor(string city, int idx, string citySlug, string sectorSlug)
    {
        var area = TextNormalizer.FoldTurkish(city) switch { "konya" => "332", "adana" => "322", "malatya" => "422", _ => "212" };
        var n = (StableHash.Of(citySlug + sectorSlug + idx) % 9_000_000) + 1_000_000;
        return $"0{area} {n / 10000:000} {n / 100 % 100:00} {n % 100:00}";
    }

    public Task<BusinessDetailsResult?> GetDetailsAsync(string providerPlaceId, CancellationToken ct) =>
        Task.FromResult<BusinessDetailsResult?>(null);
}

public class GooglePlacesOptions
{
    public const string Section = "GooglePlaces";
    public string ApiKey { get; set; } = "";
    public string BaseUrl { get; set; } = "https://places.googleapis.com";
}

/// <summary>
/// Google Places API (New) Text Search. Yalnizca resmi API kullanilir (scraping yok).
/// Pahali alanlar (websiteUri, nationalPhoneNumber) gerekli oldugu icin field mask'e eklenir;
/// ek alan istenmez (veri minimizasyonu + maliyet).
/// </summary>
public class GooglePlacesDiscoveryProvider(HttpClient http, IOptions<GooglePlacesOptions> options, ILogger<GooglePlacesDiscoveryProvider> log)
    : IBusinessDiscoveryProvider
{
    public string Name => "google_places";
    public bool IsMock => false;

    private const string FieldMask =
        "places.id,places.displayName,places.formattedAddress,places.nationalPhoneNumber,places.websiteUri,places.googleMapsUri,places.businessStatus,nextPageToken";

    public async Task<DiscoveryPageResult> SearchAsync(DiscoveryQuery q, CancellationToken ct)
    {
        var key = options.Value.ApiKey;
        if (string.IsNullOrWhiteSpace(key))
            throw new ProviderException("API_KEY_MISSING", "GOOGLE_PLACES_API_KEY tanimli degil.", false);

        using var req = new HttpRequestMessage(HttpMethod.Post, $"{options.Value.BaseUrl.TrimEnd('/')}/v1/places:searchText");
        req.Headers.Add("X-Goog-Api-Key", key);
        req.Headers.Add("X-Goog-FieldMask", FieldMask);
        req.Content = JsonContent.Create(new
        {
            textQuery = q.SearchTerm, languageCode = q.Language, regionCode = q.Region,
            pageSize = Math.Clamp(q.PageSize, 1, 20), pageToken = q.PageToken
        }, options: new JsonSerializerOptions { DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingNull });

        HttpResponseMessage resp;
        try { resp = await http.SendAsync(req, ct); }
        catch (HttpRequestException ex) { throw new ProviderException("NETWORK_ERROR", ex.Message, true); }
        catch (TaskCanceledException) when (!ct.IsCancellationRequested) { throw new ProviderException("TIMEOUT", "Places API zaman asimi.", true); }

        using (resp)
        {
            if (!resp.IsSuccessStatusCode)
            {
                var transient = resp.StatusCode == HttpStatusCode.TooManyRequests || (int)resp.StatusCode >= 500;
                var code = resp.StatusCode switch
                {
                    HttpStatusCode.TooManyRequests => "RATE_LIMITED",
                    HttpStatusCode.Unauthorized or HttpStatusCode.Forbidden => "AUTH_OR_QUOTA",
                    HttpStatusCode.BadRequest => "BAD_REQUEST",
                    _ => $"HTTP_{(int)resp.StatusCode}"
                };
                // Govde kullaniciya donmez (anahtar/ic bilgi icerebilir); yalnizca durum kodu loglanir.
                log.LogWarning("Places API hata: {Status}", (int)resp.StatusCode);
                throw new ProviderException(code, $"Places API hatasi ({(int)resp.StatusCode}).", transient);
            }

            var body = await resp.Content.ReadFromJsonAsync<PlacesResponse>(cancellationToken: ct) ?? new PlacesResponse();
            var now = DateTime.UtcNow;
            var items = (body.Places ?? new()).Where(p => !string.IsNullOrWhiteSpace(p.Id) && !string.IsNullOrWhiteSpace(p.DisplayName?.Text))
                .Select(p => new DiscoveredBusiness(Name, p.Id!, p.DisplayName!.Text!, null, p.FormattedAddress, p.NationalPhoneNumber,
                    p.WebsiteUri, p.GoogleMapsUri, p.BusinessStatus is null or "OPERATIONAL", false, now)).ToList();
            var next = string.IsNullOrWhiteSpace(body.NextPageToken) ? null : body.NextPageToken;
            return new DiscoveryPageResult(items, next, next != null, Name, now, 1);
        }
    }

    public Task<BusinessDetailsResult?> GetDetailsAsync(string providerPlaceId, CancellationToken ct) =>
        Task.FromResult<BusinessDetailsResult?>(null); // Text Search alanlari yeterli; ek detay istegi maliyet getirir.

    private class PlacesResponse
    {
        [JsonPropertyName("places")] public List<Place>? Places { get; set; }
        [JsonPropertyName("nextPageToken")] public string? NextPageToken { get; set; }
    }
    private class Place
    {
        [JsonPropertyName("id")] public string? Id { get; set; }
        [JsonPropertyName("displayName")] public DisplayName? DisplayName { get; set; }
        [JsonPropertyName("formattedAddress")] public string? FormattedAddress { get; set; }
        [JsonPropertyName("nationalPhoneNumber")] public string? NationalPhoneNumber { get; set; }
        [JsonPropertyName("websiteUri")] public string? WebsiteUri { get; set; }
        [JsonPropertyName("googleMapsUri")] public string? GoogleMapsUri { get; set; }
        [JsonPropertyName("businessStatus")] public string? BusinessStatus { get; set; }
    }
    private class DisplayName { [JsonPropertyName("text")] public string? Text { get; set; } }
}
