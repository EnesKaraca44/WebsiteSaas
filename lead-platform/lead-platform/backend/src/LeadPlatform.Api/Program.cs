using System.Security.Claims;
using System.Text;
using System.Text.Json.Serialization;
using System.Threading.RateLimiting;
using LeadPlatform.Api;
using LeadPlatform.Application;
using LeadPlatform.Infrastructure;
using LeadPlatform.Infrastructure.Persistence;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Diagnostics;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Diagnostics.HealthChecks;
using Microsoft.IdentityModel.Tokens;
using Serilog;

var builder = WebApplication.CreateBuilder(args);

// ---------- Loglama (Serilog, yapilandirilmis) ----------
builder.Host.UseSerilog((ctx, cfg) => cfg
    .ReadFrom.Configuration(ctx.Configuration)
    .Enrich.FromLogContext()
    .Enrich.WithProperty("Service", "backend-api")
    .WriteTo.Console(outputTemplate:
        "[{Timestamp:HH:mm:ss} {Level:u3}] {CorrelationId} {Message:lj} {Properties:j}{NewLine}{Exception}"));

// ---------- Servisler ----------
builder.Services.AddLeadPlatform(builder.Configuration);
builder.Services.AddHttpContextAccessor();
builder.Services.AddScoped<ICurrentUser, HttpCurrentUser>();
builder.Services.ConfigureHttpJsonOptions(o => o.SerializerOptions.Converters.Add(new JsonStringEnumConverter()));
builder.Services.AddProblemDetails();
builder.Services.AddExceptionHandler<ApiExceptionHandler>();

var jwtKey = builder.Configuration["Jwt:Key"];
if (string.IsNullOrWhiteSpace(jwtKey))
{
    if (!builder.Environment.IsDevelopment() && !builder.Environment.IsEnvironment("Testing"))
        throw new InvalidOperationException("Jwt:Key (JWT__KEY) uretimde zorunludur (en az 32 karakter).");
    jwtKey = Convert.ToBase64String(System.Security.Cryptography.RandomNumberGenerator.GetBytes(48)); // her acilista rastgele
}
if (jwtKey.Length < 32) throw new InvalidOperationException("Jwt:Key en az 32 karakter olmali.");
var signingKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtKey));
builder.Services.AddSingleton(new JwtTokenService(signingKey, builder.Configuration["Jwt:Issuer"] ?? "leadplatform",
    builder.Configuration["Jwt:Audience"] ?? "leadplatform-admin", builder.Configuration.GetValue("Jwt:ExpiresMinutes", 480)));

builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme).AddJwtBearer(o =>
{
    o.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = true, ValidIssuer = builder.Configuration["Jwt:Issuer"] ?? "leadplatform",
        ValidateAudience = true, ValidAudience = builder.Configuration["Jwt:Audience"] ?? "leadplatform-admin",
        ValidateIssuerSigningKey = true, IssuerSigningKey = signingKey,
        ValidateLifetime = true, ClockSkew = TimeSpan.FromMinutes(1)
    };
});
builder.Services.AddAuthorizationBuilder()
    .AddPolicy("Admin", p => p.RequireRole("Admin"));

var origins = (builder.Configuration["Cors:Origins"] ?? "http://localhost:5173").Split(',', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries);
builder.Services.AddCors(o => o.AddDefaultPolicy(p => p.WithOrigins(origins).AllowAnyHeader().AllowAnyMethod()));

builder.Services.AddRateLimiter(o =>
{
    o.RejectionStatusCode = StatusCodes.Status429TooManyRequests;
    o.GlobalLimiter = PartitionedRateLimiter.Create<HttpContext, string>(ctx =>
        RateLimitPartition.GetFixedWindowLimiter(ctx.Connection.RemoteIpAddress?.ToString() ?? "anon",
            _ => new FixedWindowRateLimiterOptions { PermitLimit = builder.Configuration.GetValue("RateLimit:PerMinute", 600), Window = TimeSpan.FromMinutes(1) }));
    o.AddPolicy("login", ctx => RateLimitPartition.GetFixedWindowLimiter(ctx.Connection.RemoteIpAddress?.ToString() ?? "anon",
        _ => new FixedWindowRateLimiterOptions { PermitLimit = builder.Configuration.GetValue("RateLimit:LoginPerMinute", 10), Window = TimeSpan.FromMinutes(1) }));
});

builder.Services.AddHealthChecks().AddCheck<DatabaseHealthCheck>("database", tags: new[] { "ready" });
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new() { Title = "Lead Generation Platform API", Version = "v1" });
});

var app = builder.Build();

// ---------- Middleware ----------
app.UseExceptionHandler();
app.Use(async (ctx, next) =>
{
    var cid = ctx.Request.Headers["X-Correlation-ID"].FirstOrDefault();
    if (string.IsNullOrWhiteSpace(cid) || cid.Length > 64) cid = Guid.NewGuid().ToString("N");
    ctx.Response.Headers["X-Correlation-ID"] = cid;
    ctx.Response.Headers["X-Content-Type-Options"] = "nosniff";
    ctx.Response.Headers["X-Frame-Options"] = "DENY";
    ctx.Response.Headers["Referrer-Policy"] = "no-referrer";
    using (Serilog.Context.LogContext.PushProperty("CorrelationId", cid)) await next();
});
app.UseSerilogRequestLogging();
if (builder.Configuration.GetValue("App:UseHttpsRedirection", false)) { app.UseHsts(); app.UseHttpsRedirection(); }
app.UseCors();
app.UseRateLimiter();
app.UseAuthentication();
app.UseAuthorization();

if (app.Environment.IsDevelopment() || builder.Configuration.GetValue("Swagger:Enabled", false))
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.MapHealthChecks("/health/live", new() { Predicate = _ => false });
app.MapHealthChecks("/health/ready", new() { Predicate = r => r.Tags.Contains("ready") });
app.MapApi();

// ---------- Veritabani hazirlama ----------
if (builder.Configuration.GetValue("Database:AutoMigrate", true))
{
    using var scope = app.Services.CreateScope();
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    if (db.Database.IsNpgsql()) await db.Database.MigrateAsync();
    else await db.Database.EnsureCreatedAsync();
    await Seeder.SeedCatalogAsync(db);

    var adminEmail = builder.Configuration["Admin:Email"];
    var adminPassword = builder.Configuration["Admin:Password"];
    if (!string.IsNullOrWhiteSpace(adminPassword))
    {
        if (!app.Environment.IsDevelopment() && !app.Environment.IsEnvironment("Testing") &&
            (adminPassword.Length < 12 || adminPassword.Contains("change-me", StringComparison.OrdinalIgnoreCase)))
            throw new InvalidOperationException("Admin:Password uretimde en az 12 karakter olmali ve varsayilan deger kullanilmamali.");
        await Seeder.SeedAdminAsync(db, adminEmail ?? "admin@local", adminPassword);
    }
    else app.Logger.LogWarning("Admin:Password tanimli degil; yonetici kullanicisi olusturulmadi.");
}

app.Run();

public partial class Program;

// ---------- Yardimcilar ----------
namespace LeadPlatform.Api
{
    public class HttpCurrentUser(IHttpContextAccessor accessor) : ICurrentUser
    {
        public string? UserId => accessor.HttpContext?.User.FindFirstValue(ClaimTypes.Email)
                                 ?? accessor.HttpContext?.User.FindFirstValue("email");
    }

    public class DatabaseHealthCheck(AppDbContext db) : IHealthCheck
    {
        public async Task<HealthCheckResult> CheckHealthAsync(HealthCheckContext context, CancellationToken ct = default) =>
            await db.Database.CanConnectAsync(ct) ? HealthCheckResult.Healthy() : HealthCheckResult.Unhealthy("Veritabanina baglanilamadi.");
    }

    /// <summary>Kullaniciya anlasilir, loglarda ayrintili hata. Ic hatalar istemciye sizdirilmaz.</summary>
    public class ApiExceptionHandler(ILogger<ApiExceptionHandler> log, IProblemDetailsService problems) : IExceptionHandler
    {
        public async ValueTask<bool> TryHandleAsync(HttpContext ctx, Exception ex, CancellationToken ct)
        {
            ProblemDetails pd;
            switch (ex)
            {
                case ValidationFailedException v:
                    pd = new ProblemDetails { Status = 400, Title = v.Message, Extensions = { ["errors"] = v.Errors, ["code"] = v.Code } };
                    break;
                case AppException a:
                    pd = new ProblemDetails { Status = a.Status, Title = a.Message, Extensions = { ["code"] = a.Code } };
                    break;
                case OperationCanceledException:
                    return true;
                default:
                    log.LogError(ex, "Beklenmeyen hata {Path}", ctx.Request.Path.Value);
                    pd = new ProblemDetails { Status = 500, Title = "Beklenmeyen bir hata olustu.", Extensions = { ["code"] = "INTERNAL_ERROR" } };
                    break;
            }
            pd.Extensions["correlationId"] = ctx.Response.Headers["X-Correlation-ID"].ToString();
            ctx.Response.StatusCode = pd.Status ?? 500;
            return await problems.TryWriteAsync(new ProblemDetailsContext { HttpContext = ctx, ProblemDetails = pd });
        }
    }

    public class JwtTokenService(SymmetricSecurityKey key, string issuer, string audience, int expiresMinutes)
    {
        public (string Token, DateTime ExpiresAt) Create(string email, string role)
        {
            var expires = DateTime.UtcNow.AddMinutes(expiresMinutes);
            var token = new System.IdentityModel.Tokens.Jwt.JwtSecurityToken(issuer, audience,
                new[] { new Claim(ClaimTypes.Email, email), new Claim(ClaimTypes.Role, role) },
                expires: expires, signingCredentials: new SigningCredentials(key, SecurityAlgorithms.HmacSha256));
            return (new System.IdentityModel.Tokens.Jwt.JwtSecurityTokenHandler().WriteToken(token), expires);
        }
    }
}
