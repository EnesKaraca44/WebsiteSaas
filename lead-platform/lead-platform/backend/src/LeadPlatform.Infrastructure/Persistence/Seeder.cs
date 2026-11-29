using LeadPlatform.Application;
using LeadPlatform.Domain;
using Microsoft.EntityFrameworkCore;

namespace LeadPlatform.Infrastructure.Persistence;

/// <summary>
/// Baslangic verisi. Hepsi IsSeed=true ile isaretlidir ve panelden degistirilebilir.
/// Sehirler proje kararidir (Konya, Adana, Malatya). Sektorler ve tasarimlar web_altyapi klasorundeki
/// mevcut 17 demodan turetilmistir; demo URL'leri BOS birakilir (yayinlanmis adres uydurulmaz).
/// </summary>
public static class Seeder
{
    private record SectorSeed(string Name, string[] Keywords, string Description);
    private record TemplateSeed(string Name, string SectorName, string Path, bool Main, string Style);

    private static readonly SectorSeed[] Sectors =
    {
        new("Diş Kliniği", new[] { "diş kliniği", "diş hekimi", "ağız ve diş sağlığı" }, "Diş klinikleri ve ağız-diş sağlığı merkezleri"),
        new("Saç Ekimi Kliniği", new[] { "saç ekimi", "saç ekim merkezi" }, "Saç ekimi klinikleri"),
        new("Konut / İnşaat", new[] { "inşaat firması", "konut projesi", "müteahhit" }, "Konut projesi geliştiren inşaat firmaları"),
        new("Restoran & Kafe", new[] { "restoran", "kafe", "steakhouse" }, "Restoran ve kafeler"),
        new("Otel", new[] { "otel", "butik otel", "konak otel" }, "Oteller ve butik konaklama"),
        new("Beach Club", new[] { "beach club", "plaj" }, "Beach club ve plaj işletmeleri"),
        new("Düğün Mekânı", new[] { "düğün salonu", "düğün mekanı", "nikah salonu" }, "Düğün salonları ve bahçe mekânları")
    };

    private static readonly TemplateSeed[] Templates =
    {
        new("Lumen Dental", "Diş Kliniği", "saglik/lumen-dental", true, "aydınlık"),
        new("Noir Dental Studio", "Diş Kliniği", "saglik/noir-dental-studio", false, "koyu"),
        new("Defne Ağız ve Diş", "Diş Kliniği", "saglik/defne-agiz-ve-dis", false, "sıcak"),
        new("Norvia Hair Clinic", "Saç Ekimi Kliniği", "saglik/norvia-hair-clinic", true, "koyu, greft hesaplayıcı"),
        new("Aksa Hair", "Saç Ekimi Kliniği", "saglik/aksa-hair", false, "aydınlık"),
        new("Nara Residence", "Konut / İnşaat", "insaat/nara-residence", true, "sıcak, daire seçici"),
        new("Vertika Kule", "Konut / İnşaat", "insaat/vertika-kule", false, "koyu"),
        new("Park Avlu Evleri", "Konut / İnşaat", "insaat/park-avlu-evleri", false, "aydınlık"),
        new("Ateş Steakhouse", "Restoran & Kafe", "restoran/ates-steakhouse", true, "koyu"),
        new("Ova Restoran", "Restoran & Kafe", "restoran/ova-restoran", false, "aydınlık"),
        new("Mola Kahve", "Restoran & Kafe", "restoran/mola-kahve", false, "sıcak"),
        new("Kayra Butik Otel", "Otel", "otel/kayra-butik-otel", true, "aydınlık"),
        new("Taşhan Konak Otel", "Otel", "otel/tashan-konak-otel", false, "sıcak"),
        new("Mavra Beach Club", "Beach Club", "beach/mavra-beach-club", true, "aydınlık"),
        new("Selene Beach", "Beach Club", "beach/selene-beach", false, "koyu"),
        new("Lavanta Bahçe", "Düğün Mekânı", "dugun/lavanta-bahce", true, "sıcak, doluluk takvimi"),
        new("Beyaz Köşk", "Düğün Mekânı", "dugun/beyaz-kosk", false, "aydınlık")
    };

    public static async Task SeedCatalogAsync(AppDbContext db, CancellationToken ct = default)
    {
        foreach (var name in new[] { "Konya", "Adana", "Malatya" })
            if (!await db.Cities.AnyAsync(c => c.Name == name, ct))
                db.Cities.Add(new City { Name = name, IsSeed = true });

        foreach (var s in Sectors)
        {
            var slug = TextNormalizer.Slugify(s.Name);
            if (!await db.Sectors.AnyAsync(x => x.Slug == slug, ct))
                db.Sectors.Add(new Sector { Name = s.Name, Slug = slug, Description = s.Description, IsSeed = true, SearchKeywordsJson = Json.Serialize(s.Keywords) });
        }
        await db.SaveChangesAsync(ct);

        foreach (var t in Templates)
        {
            if (await db.Templates.AnyAsync(x => x.SourcePath == t.Path, ct)) continue;
            var sector = await db.Sectors.FirstAsync(s => s.Slug == TextNormalizer.Slugify(t.SectorName), ct);
            db.Templates.Add(new Template
            {
                Name = t.Name, SectorId = sector.Id, SourcePath = t.Path, IsSeed = true, Variant = t.Main ? "main" : "variation",
                Description = $"Konsept demo ({t.Style}).", FeaturesJson = Json.Serialize(new[] { t.Style, "TR/EN", "WhatsApp çubuğu", "çerez kutusu" })
            });
        }
        if (!await db.BrandSettings.AnyAsync(ct)) db.BrandSettings.Add(new BrandSettings());
        await db.SaveChangesAsync(ct);
    }

    public static async Task SeedAdminAsync(AppDbContext db, string email, string password, CancellationToken ct = default)
    {
        if (string.IsNullOrWhiteSpace(email) || string.IsNullOrWhiteSpace(password)) return;
        email = email.Trim().ToLowerInvariant();
        if (await db.AdminUsers.AnyAsync(u => u.Email == email, ct)) return;
        db.AdminUsers.Add(new AdminUser { Email = email, PasswordHash = PasswordHasher.Hash(password), Role = UserRole.Admin });
        await db.SaveChangesAsync(ct);
    }
}

/// <summary>PBKDF2-SHA256 parola ozeti: v1.iterations.salt.hash</summary>
public static class PasswordHasher
{
    private const int Iterations = 210_000;

    public static string Hash(string password)
    {
        var salt = System.Security.Cryptography.RandomNumberGenerator.GetBytes(16);
        var hash = System.Security.Cryptography.Rfc2898DeriveBytes.Pbkdf2(
            password, salt, Iterations, System.Security.Cryptography.HashAlgorithmName.SHA256, 32);
        return $"v1.{Iterations}.{Convert.ToBase64String(salt)}.{Convert.ToBase64String(hash)}";
    }

    public static bool Verify(string password, string stored)
    {
        var parts = stored.Split('.');
        if (parts.Length != 4 || parts[0] != "v1" || !int.TryParse(parts[1], out var iter)) return false;
        var salt = Convert.FromBase64String(parts[2]);
        var expected = Convert.FromBase64String(parts[3]);
        var actual = System.Security.Cryptography.Rfc2898DeriveBytes.Pbkdf2(
            password, salt, iter, System.Security.Cryptography.HashAlgorithmName.SHA256, expected.Length);
        return System.Security.Cryptography.CryptographicOperations.FixedTimeEquals(actual, expected);
    }
}
