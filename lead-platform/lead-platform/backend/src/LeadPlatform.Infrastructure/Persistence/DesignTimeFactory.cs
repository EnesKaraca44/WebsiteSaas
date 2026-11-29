using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;

namespace LeadPlatform.Infrastructure.Persistence;

/// <summary>Yalnizca `dotnet ef migrations` icin. Gercek baglanti calisma zamaninda konfigurasyondan gelir.</summary>
public class DesignTimeFactory : IDesignTimeDbContextFactory<AppDbContext>
{
    public AppDbContext CreateDbContext(string[] args)
    {
        var options = new DbContextOptionsBuilder<AppDbContext>()
            .UseNpgsql("Host=localhost;Database=leadgen_design;Username=design;Password=design")
            .Options;
        return new AppDbContext(options);
    }
}
