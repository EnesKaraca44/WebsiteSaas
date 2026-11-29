using LeadPlatform.Application;
using LeadPlatform.Domain;

namespace LeadPlatform.Tests;

public class NormalizerTests
{
    [Theory]
    [InlineData("Çınar Diş Kliniği Ltd. Şti.", "cinar dis klinigi")]
    [InlineData("  İSTİKLAL   Restoran ", "istiklal restoran")]
    [InlineData("ŞEKER & Ortakları A.Ş.", "seker ortaklari")]
    public void NormalizeName_folds_turkish_and_drops_noise(string input, string expected) =>
        Assert.Equal(expected, TextNormalizer.NormalizeName(input));

    [Theory]
    [InlineData("0332 123 45 67", "+903321234567")]
    [InlineData("+90 (332) 123 45 67", "+903321234567")]
    [InlineData("332 123 4567", "+903321234567")]
    [InlineData("0090 332 123 45 67", "+903321234567")]
    [InlineData("12", null)]
    [InlineData(null, null)]
    public void NormalizePhone_handles_turkish_formats(string? input, string? expected) =>
        Assert.Equal(expected, TextNormalizer.NormalizePhone(input));

    [Theory]
    [InlineData("https://www.Example.com/path", WebsiteKind.Own, "example.com")]
    [InlineData("example.com.tr", WebsiteKind.Own, "example.com.tr")]
    [InlineData("https://www.instagram.com/kafe", WebsiteKind.SocialOnly, "instagram.com")]
    [InlineData("https://m.facebook.com/x", WebsiteKind.SocialOnly, "m.facebook.com")]
    [InlineData("", WebsiteKind.None, null)]
    [InlineData("javascript:alert(1)", WebsiteKind.None, null)]
    [InlineData("ftp://example.com", WebsiteKind.None, null)]
    public void ClassifyWebsite_separates_own_social_and_invalid(string? url, WebsiteKind kind, string? domain)
    {
        var r = TextNormalizer.ClassifyWebsite(url);
        Assert.Equal(kind, r.Kind);
        Assert.Equal(domain, r.Domain);
    }

    [Fact]
    public void Similarity_is_one_for_equal_and_low_for_different()
    {
        Assert.Equal(1.0, TextNormalizer.Similarity("abc", "abc"));
        Assert.True(TextNormalizer.Similarity("cinar dis klinigi", "cinar dis klinik") > 0.85);
        Assert.True(TextNormalizer.Similarity("akasya otel", "merkez restoran") < 0.5);
    }
}

public class DuplicateDetectorTests
{
    private static Business B(string name, string? phone = null, string? domain = null, string? address = null) => new()
    {
        Name = name, NormalizedName = TextNormalizer.NormalizeName(name), NormalizedPhone = phone,
        WebsiteDomain = domain, WebsiteKind = domain == null ? WebsiteKind.None : WebsiteKind.Own, Address = address
    };

    [Fact]
    public void Same_phone_and_similar_name_is_same_business()
    {
        var existing = B("Akasya Diş Kliniği", "+903321234567");
        var m = DuplicateDetector.Evaluate(new NormalizedCandidate("akasya dis klinigi", "+903321234567", null, null), new[] { existing });
        Assert.NotNull(m);
        Assert.Equal(DuplicateDecision.SameBusiness, m!.Decision);
    }

    [Fact]
    public void Same_phone_but_different_name_needs_review_not_auto_merge()
    {
        var existing = B("Akasya Diş Kliniği", "+903321234567");
        var m = DuplicateDetector.Evaluate(new NormalizedCandidate("merkez saglik grubu", "+903321234567", null, null), new[] { existing });
        Assert.Equal(DuplicateDecision.NeedsReview, m!.Decision);
    }

    [Fact]
    public void Same_domain_and_name_is_same_business()
    {
        var existing = B("Lale Otel", domain: "laleotel.com");
        var m = DuplicateDetector.Evaluate(new NormalizedCandidate("lale otel", null, "laleotel.com", null), new[] { existing });
        Assert.Equal(DuplicateDecision.SameBusiness, m!.Decision);
    }

    [Fact]
    public void Name_and_address_similarity_only_goes_to_review()
    {
        var existing = B("Pınar Kafe", address: "Merkez Mah. 5. Sk. No:3 Konya");
        var m = DuplicateDetector.Evaluate(new NormalizedCandidate("pinar kafe", null, null,
            TextNormalizer.NormalizeName("Merkez Mah. 5. Sk. No:3 Konya")), new[] { existing });
        Assert.Equal(DuplicateDecision.NeedsReview, m!.Decision);
    }

    [Fact]
    public void Unrelated_businesses_do_not_match()
    {
        var existing = B("Lale Otel", "+903321111111", "laleotel.com", "A Mah.");
        var m = DuplicateDetector.Evaluate(new NormalizedCandidate("deniz restoran", "+903329999999", "denizrestoran.com", "B Mah."), new[] { existing });
        Assert.Null(m);
    }
}

public class WebsiteStatusPolicyTests
{
    private static readonly DateTime Now = new(2026, 1, 10, 12, 0, 0, DateTimeKind.Utc);

    private static WebsiteAnalysisResult R(string status, string? kind = null, string conf = "Medium") =>
        new(status, null, null, null, null, null, null, null, null, "NotChecked", kind, conf, new List<string>(),
            new Dictionary<string, object?>(), "t", false, Now);

    private static WebsiteAnalysis Prev(WebsiteStatus s, string? kind, TimeSpan ago, bool manual = false) =>
        new() { Status = s, FailureKind = kind, CheckedAt = Now - ago, IsManual = manual };

    [Fact]
    public void Active_stays_active()
    {
        var d = WebsiteStatusPolicy.Decide(R("Active", conf: "High"), Array.Empty<WebsiteAnalysis>(), 2, TimeSpan.FromMinutes(60), Now);
        Assert.Equal(WebsiteStatus.Active, d.Status);
    }

    [Fact]
    public void Single_dns_failure_is_inaccessible_not_notfound()
    {
        var d = WebsiteStatusPolicy.Decide(R("Inaccessible", "dns_nxdomain"), Array.Empty<WebsiteAnalysis>(), 2, TimeSpan.FromMinutes(60), Now);
        Assert.Equal(WebsiteStatus.Inaccessible, d.Status);
        Assert.Contains(d.Warnings, w => w.Contains("tekrar kontrol"));
    }

    [Fact]
    public void Two_separated_gone_checks_become_notfound()
    {
        var prev = new[] { Prev(WebsiteStatus.Inaccessible, "dns_nxdomain", TimeSpan.FromHours(3)) };
        var d = WebsiteStatusPolicy.Decide(R("Inaccessible", "dns_nxdomain"), prev, 2, TimeSpan.FromMinutes(60), Now);
        Assert.Equal(WebsiteStatus.NotFound, d.Status);
        Assert.Equal("High", d.Confidence);
    }

    [Fact]
    public void Two_checks_too_close_together_do_not_confirm()
    {
        var prev = new[] { Prev(WebsiteStatus.Inaccessible, "http_404", TimeSpan.FromMinutes(5)) };
        var d = WebsiteStatusPolicy.Decide(R("Inaccessible", "http_404"), prev, 2, TimeSpan.FromMinutes(60), Now);
        Assert.Equal(WebsiteStatus.Inaccessible, d.Status);
    }

    [Fact]
    public void A_non_gone_check_in_between_breaks_the_chain()
    {
        var prev = new[]
        {
            Prev(WebsiteStatus.Inaccessible, "timeout", TimeSpan.FromHours(2)),
            Prev(WebsiteStatus.Inaccessible, "dns_nxdomain", TimeSpan.FromHours(5))
        };
        var d = WebsiteStatusPolicy.Decide(R("Inaccessible", "dns_nxdomain"), prev, 2, TimeSpan.FromMinutes(60), Now);
        Assert.Equal(WebsiteStatus.Inaccessible, d.Status);
    }

    [Theory]
    [InlineData("timeout")]
    [InlineData("tls_error")]
    [InlineData("http_5xx")]
    [InlineData("http_403")]
    public void Other_failures_never_become_notfound(string kind)
    {
        var prev = new[] { Prev(WebsiteStatus.Inaccessible, kind, TimeSpan.FromHours(5)) };
        var d = WebsiteStatusPolicy.Decide(R("Inaccessible", kind), prev, 2, TimeSpan.FromMinutes(60), Now);
        Assert.Equal(WebsiteStatus.Inaccessible, d.Status);
    }

    [Theory]
    [InlineData("blocked_captcha")]
    [InlineData("robots_disallowed")]
    [InlineData("blocked_ssrf")]
    public void Blocked_or_disallowed_is_unverified(string kind)
    {
        var d = WebsiteStatusPolicy.Decide(R("Inaccessible", kind), Array.Empty<WebsiteAnalysis>(), 2, TimeSpan.Zero, Now);
        Assert.Equal(WebsiteStatus.Unverified, d.Status);
    }

    [Fact]
    public void Manual_analyses_are_not_counted_as_automatic_confirmations()
    {
        var prev = new[] { Prev(WebsiteStatus.NotFound, "dns_nxdomain", TimeSpan.FromHours(5), manual: true) };
        var d = WebsiteStatusPolicy.Decide(R("Inaccessible", "dns_nxdomain"), prev, 2, TimeSpan.FromMinutes(60), Now);
        Assert.Equal(WebsiteStatus.Inaccessible, d.Status);
    }

    [Fact]
    public void Unknown_worker_status_is_unverified()
    {
        var d = WebsiteStatusPolicy.Decide(R("Weird"), Array.Empty<WebsiteAnalysis>(), 2, TimeSpan.Zero, Now);
        Assert.Equal(WebsiteStatus.Unverified, d.Status);
    }
}

public class DigitalStateTests
{
    [Fact]
    public void Empty_website_field_is_no_evidence_not_verified_absence()
    {
        var b = new Business { WebsiteKind = WebsiteKind.None, WebsiteStatus = WebsiteStatus.Unverified };
        Assert.Equal(DigitalState.NoWebsiteEvidence, DigitalStateResolver.Resolve(b, null));
    }

    [Fact]
    public void Notfound_is_verified_absence()
    {
        var b = new Business { WebsiteStatus = WebsiteStatus.NotFound };
        Assert.Equal(DigitalState.NoWebsiteVerified, DigitalStateResolver.Resolve(b, null));
    }

    [Fact]
    public void Active_with_mobile_failure_is_potential_improvement()
    {
        var b = new Business { WebsiteStatus = WebsiteStatus.Active };
        var a = new WebsiteAnalysis { Status = WebsiteStatus.Active, MobileViewportStatus = "Failed", HasContactPage = true };
        Assert.Equal(DigitalState.WebsitePotentialImprovement, DigitalStateResolver.Resolve(b, a));
    }

    [Fact]
    public void Active_without_signals_is_active() =>
        Assert.Equal(DigitalState.WebsiteActive, DigitalStateResolver.Resolve(new Business { WebsiteStatus = WebsiteStatus.Active },
            new WebsiteAnalysis { Status = WebsiteStatus.Active, MobileViewportStatus = "Passed", HasContactPage = true, HasServicesPage = true, HasBookingFlow = true }));
}

public class LeadScoringTests
{
    private static readonly ScoringWeights W = new();

    private static Business Biz(WebsiteStatus st, WebsiteKind kind = WebsiteKind.None) => new()
    {
        WebsiteStatus = st, WebsiteKind = kind, IsOperational = true, Address = "x", PublicPhone = "0332", LastVerifiedAt = DateTime.UtcNow
    };

    [Fact]
    public void Verified_no_website_with_everything_scores_high_and_explains()
    {
        var r = LeadScoring.Evaluate(new ScoreInput(Biz(WebsiteStatus.NotFound), null, true, true, false, true), W);
        Assert.Equal(30 + 15 + 15 + 15 + 10, r.Total);
        Assert.False(r.SendingBlocked);
        Assert.All(r.Items, i => Assert.False(string.IsNullOrWhiteSpace(i.Explanation)));
        Assert.Contains(r.Items, i => i.RuleCode == "NO_WEBSITE_VERIFIED" && i.Points == 30);
    }

    [Fact]
    public void Unverified_empty_website_gets_no_website_points()
    {
        var r = LeadScoring.Evaluate(new ScoreInput(Biz(WebsiteStatus.Unverified), null, true, true, false, true), W);
        Assert.DoesNotContain(r.Items, i => i.RuleCode == "NO_WEBSITE_VERIFIED");
    }

    [Fact]
    public void Social_only_is_scored_separately_from_verified_absence()
    {
        var r = LeadScoring.Evaluate(new ScoreInput(Biz(WebsiteStatus.Unverified, WebsiteKind.SocialOnly), null, false, false, false, true), W);
        Assert.Contains(r.Items, i => i.RuleCode == "SOCIAL_ONLY");
        Assert.DoesNotContain(r.Items, i => i.RuleCode == "NO_WEBSITE_VERIFIED");
    }

    [Fact]
    public void Improvement_points_only_for_active_with_signals()
    {
        var a = new WebsiteAnalysis { Status = WebsiteStatus.Active, MobileViewportStatus = "Failed" };
        var r = LeadScoring.Evaluate(new ScoreInput(Biz(WebsiteStatus.Active, WebsiteKind.Own), a, false, false, false, true), W);
        Assert.Contains(r.Items, i => i.RuleCode == "WEBSITE_IMPROVEMENT" && i.Points == 10);
    }

    [Fact]
    public void Duplicate_conflict_subtracts()
    {
        var b = Biz(WebsiteStatus.NotFound); b.ConflictFlags = 1;
        var withConflict = LeadScoring.Evaluate(new ScoreInput(b, null, true, true, false, true), W).Total;
        b.ConflictFlags = 0;
        var without = LeadScoring.Evaluate(new ScoreInput(b, null, true, true, false, true), W).Total;
        Assert.Equal(without - 20, withConflict);
    }

    [Fact]
    public void Suppressed_is_zero_and_blocked_regardless_of_other_points()
    {
        var r = LeadScoring.Evaluate(new ScoreInput(Biz(WebsiteStatus.NotFound), null, true, true, true, true), W);
        Assert.Equal(0, r.Total);
        Assert.True(r.SendingBlocked);
        Assert.Contains(r.Items, i => i.RuleCode == "SUPPRESSED");
    }

    [Fact]
    public void Unknown_consent_blocks_sending_but_high_score_cannot_override()
    {
        var r = LeadScoring.Evaluate(new ScoreInput(Biz(WebsiteStatus.NotFound), null, true, true, false, ConsentCleared: false), W);
        Assert.True(r.Total >= 80);
        Assert.True(r.SendingBlocked);
    }

    [Fact]
    public void Custom_weights_are_applied()
    {
        var w = new ScoringWeights { WebsiteNotFoundVerified = 50 };
        var r = LeadScoring.Evaluate(new ScoreInput(Biz(WebsiteStatus.NotFound), null, false, false, false, true), w);
        Assert.Contains(r.Items, i => i.RuleCode == "NO_WEBSITE_VERIFIED" && i.Points == 50);
    }

    [Fact]
    public void Score_is_clamped_to_0_100()
    {
        var w = new ScoringWeights { WebsiteNotFoundVerified = 500 };
        Assert.Equal(100, LeadScoring.Evaluate(new ScoreInput(Biz(WebsiteStatus.NotFound), null, true, true, false, true), w).Total);
        var neg = new ScoringWeights { DuplicateConflict = -500 };
        var b = Biz(WebsiteStatus.Pending); b.ConflictFlags = 1;
        Assert.Equal(0, LeadScoring.Evaluate(new ScoreInput(b, null, false, false, false, true), neg).Total);
    }
}

public class TemplateMatchingTests
{
    [Fact]
    public void Returns_only_active_templates_of_the_same_sector_main_first()
    {
        var sector = Guid.NewGuid();
        var list = new[]
        {
            new Template { Name = "B", SectorId = sector, Variant = "variation" },
            new Template { Name = "A", SectorId = sector, Variant = "main" },
            new Template { Name = "X", SectorId = Guid.NewGuid(), Variant = "main" },
            new Template { Name = "Off", SectorId = sector, IsActive = false }
        };
        var r = TemplateMatching.Rank(sector, list);
        Assert.Equal(new[] { "A", "B" }, r.Select(x => x.Template.Name));
        Assert.True(r[0].Score > r[1].Score);
    }

    [Fact]
    public void No_sector_or_no_match_returns_empty()
    {
        Assert.Empty(TemplateMatching.Rank(null, new[] { new Template() }));
        Assert.Empty(TemplateMatching.Rank(Guid.NewGuid(), new[] { new Template { SectorId = Guid.NewGuid() } }));
    }
}

public class ComplianceGateTests
{
    private static (MessageDraft d, Business b) Setup(MessageStatus status = MessageStatus.Approved)
    {
        var b = new Business { Name = "x", IsMock = false };
        var d = new MessageDraft { BusinessId = b.Id, Channel = ContactChannel.Email, Status = status, Body = "hi", ApprovedBody = "hi" };
        return (d, b);
    }

    private static ConsentRecord Ok(Business b) => new()
    {
        BusinessId = b.Id, Channel = ContactChannel.Email, ConsentStatus = ConsentStatus.Granted,
        LegalBasisReviewStatus = LegalReviewStatus.Approved, ConsentSource = "form"
    };

    private static ComplianceResult Run(MessageDraft d, Business b, IEnumerable<ConsentRecord>? c = null, IEnumerable<SuppressionEntry>? s = null,
        bool enabled = true, bool adapter = true, bool contact = true) =>
        ComplianceGate.Evaluate(new ComplianceInput(d, b, (c ?? Array.Empty<ConsentRecord>()).ToList(), (s ?? Array.Empty<SuppressionEntry>()).ToList(), enabled, adapter, contact));

    [Fact]
    public void Everything_in_place_passes()
    {
        var (d, b) = Setup();
        Assert.True(Run(d, b, new[] { Ok(b) }).Passed);
    }

    [Fact]
    public void Default_disabled_sending_blocks_even_with_consent()
    {
        var (d, b) = Setup();
        var r = Run(d, b, new[] { Ok(b) }, enabled: false);
        Assert.False(r.Passed);
        Assert.Contains("SENDING_DISABLED", r.Reasons);
    }

    [Fact]
    public void Unknown_consent_blocks()
    {
        var (d, b) = Setup();
        var r = Run(d, b);
        Assert.Contains("CONSENT_NOT_GRANTED", r.Reasons);
        Assert.Contains("LEGAL_REVIEW_PENDING", r.Reasons);
    }

    [Fact]
    public void Granted_consent_without_legal_review_still_blocks()
    {
        var (d, b) = Setup();
        var c = Ok(b); c.LegalBasisReviewStatus = LegalReviewStatus.NotReviewed;
        var r = Run(d, b, new[] { c });
        Assert.False(r.Passed);
        Assert.Contains("LEGAL_REVIEW_PENDING", r.Reasons);
    }

    [Fact]
    public void Suppression_blocks_for_all_channels_or_matching_channel()
    {
        var (d, b) = Setup();
        Assert.Contains("SUPPRESSED", Run(d, b, new[] { Ok(b) }, new[] { new SuppressionEntry { BusinessId = b.Id, Channel = null } }).Reasons);
        Assert.Contains("SUPPRESSED", Run(d, b, new[] { Ok(b) }, new[] { new SuppressionEntry { BusinessId = b.Id, Channel = ContactChannel.Email } }).Reasons);
        Assert.DoesNotContain("SUPPRESSED", Run(d, b, new[] { Ok(b) }, new[] { new SuppressionEntry { BusinessId = b.Id, Channel = ContactChannel.Sms } }).Reasons);
    }

    [Fact]
    public void Revoked_latest_consent_blocks_even_if_older_granted()
    {
        var (d, b) = Setup();
        var granted = Ok(b); granted.CapturedAt = DateTime.UtcNow.AddDays(-5);
        var revoked = Ok(b); revoked.ConsentStatus = ConsentStatus.Revoked; revoked.CapturedAt = DateTime.UtcNow;
        Assert.Contains("CONSENT_NOT_GRANTED", Run(d, b, new[] { granted, revoked }).Reasons);
    }

    [Fact]
    public void Unapproved_or_edited_after_approval_blocks()
    {
        var (d, b) = Setup(MessageStatus.Draft);
        Assert.Contains("NOT_APPROVED", Run(d, b, new[] { Ok(b) }).Reasons);
        var (d2, b2) = Setup(); d2.Body = "edited";
        Assert.Contains("BODY_CHANGED_AFTER_APPROVAL", Run(d2, b2, new[] { Ok(b2) }).Reasons);
    }

    [Fact]
    public void Mock_business_never_sends()
    {
        var (d, b) = Setup(); b.IsMock = true;
        Assert.Contains("MOCK_BUSINESS", Run(d, b, new[] { Ok(b) }).Reasons);
    }

    [Fact]
    public void Missing_contact_or_adapter_blocks_and_iys_rejection_blocks()
    {
        var (d, b) = Setup();
        Assert.Contains("NO_CONTACT_FOR_CHANNEL", Run(d, b, new[] { Ok(b) }, contact: false).Reasons);
        Assert.Contains("NO_CHANNEL_ADAPTER", Run(d, b, new[] { Ok(b) }, adapter: false).Reasons);
        var c = Ok(b); c.IysStatus = "Rejected";
        Assert.Contains("IYS_REJECTED", Run(d, b, new[] { c }).Reasons);
    }
}

public class DraftWorkflowTests
{
    [Theory]
    [InlineData(MessageStatus.Draft, MessageStatus.PendingReview, true)]
    [InlineData(MessageStatus.PendingReview, MessageStatus.Approved, true)]
    [InlineData(MessageStatus.PendingReview, MessageStatus.Rejected, true)]
    [InlineData(MessageStatus.Approved, MessageStatus.Queued, true)]
    [InlineData(MessageStatus.Queued, MessageStatus.Sent, true)]
    [InlineData(MessageStatus.Draft, MessageStatus.Approved, false)]
    [InlineData(MessageStatus.Draft, MessageStatus.Sent, false)]
    [InlineData(MessageStatus.Rejected, MessageStatus.Approved, false)]
    [InlineData(MessageStatus.Sent, MessageStatus.Draft, false)]
    [InlineData(MessageStatus.Suppressed, MessageStatus.Approved, false)]
    public void Transitions_follow_the_state_machine(MessageStatus from, MessageStatus to, bool allowed) =>
        Assert.Equal(allowed, DraftWorkflow.CanTransition(from, to));

    [Fact]
    public void Invalid_transition_throws_conflict()
    {
        var d = new MessageDraft { Status = MessageStatus.Draft };
        var ex = Assert.Throws<AppException>(() => DraftWorkflow.Transition(d, MessageStatus.Sent));
        Assert.Equal(409, ex.Status);
    }
}

public class DraftClaimsValidatorTests
{
    private static ClaimsValidation V(string body, Business b, WebsiteAnalysis? a = null, string[]? urls = null, string[]? banned = null, int? max = null) =>
        DraftClaimsValidator.Validate(null, body, b, a, urls ?? Array.Empty<string>(), banned ?? Array.Empty<string>(), max);

    private static Business Biz(WebsiteStatus s, bool mock = false) => new() { WebsiteStatus = s, IsMock = mock };

    [Theory]
    [InlineData("Merhaba, web siteniz yok gibi görünüyor.")]
    [InlineData("Maalesef web sitesi bulunmuyor.")]
    [InlineData("Sitesi yok.")]
    public void No_website_claim_rejected_unless_notfound(string body)
    {
        Assert.Contains(V(body, Biz(WebsiteStatus.Unverified)).Errors, e => e.StartsWith("UNVERIFIED_NO_WEBSITE_CLAIM"));
        Assert.Contains(V(body, Biz(WebsiteStatus.Inaccessible)).Errors, e => e.StartsWith("UNVERIFIED_NO_WEBSITE_CLAIM"));
        Assert.DoesNotContain(V(body, Biz(WebsiteStatus.NotFound)).Errors, e => e.StartsWith("UNVERIFIED_NO_WEBSITE_CLAIM"));
    }

    [Fact]
    public void Reviewed_claim_requires_real_non_mock_analysis()
    {
        const string body = "Web sitenizi inceledik ve eksikler gördük.";
        Assert.Contains(V(body, Biz(WebsiteStatus.Active)).Errors, e => e.StartsWith("UNPERFORMED_REVIEW_CLAIM"));
        var mockA = new WebsiteAnalysis { Status = WebsiteStatus.Active, IsMock = true };
        Assert.Contains(V(body, Biz(WebsiteStatus.Active), mockA).Errors, e => e.StartsWith("UNPERFORMED_REVIEW_CLAIM"));
        var real = new WebsiteAnalysis { Status = WebsiteStatus.Active, IsMock = false };
        Assert.DoesNotContain(V(body, Biz(WebsiteStatus.Active), real).Errors, e => e.StartsWith("UNPERFORMED_REVIEW_CLAIM"));
    }

    [Theory]
    [InlineData("Paket fiyatı 5000 TL.")]
    [InlineData("%20 indirim yapıyoruz.")]
    [InlineData("Sadece $500.")]
    public void Prices_and_discounts_are_errors(string body) =>
        Assert.Contains(V(body, Biz(WebsiteStatus.Active)).Errors, e => e.StartsWith("UNAPPROVED_PRICE_OR_DISCOUNT"));

    [Fact]
    public void Free_or_reference_language_is_only_a_warning()
    {
        var r = V("Ücretsiz bir demo hazırlayabiliriz.", Biz(WebsiteStatus.Active));
        Assert.True(r.IsValid);
        Assert.NotEmpty(r.Warnings);
    }

    [Fact]
    public void Only_approved_urls_are_allowed()
    {
        var ok = V("Örnek: https://demo.example.com/lumen", Biz(WebsiteStatus.Active), urls: new[] { "https://demo.example.com/lumen/" });
        Assert.True(ok.IsValid);
        var bad = V("Örnek: https://evil.example.org/x", Biz(WebsiteStatus.Active), urls: new[] { "https://demo.example.com/lumen" });
        Assert.Contains(bad.Errors, e => e.StartsWith("UNAPPROVED_URL"));
        Assert.Contains(V("Bakın www.baska.com", Biz(WebsiteStatus.Active)).Errors, e => e.StartsWith("UNAPPROVED_URL"));
    }

    [Fact]
    public void Default_and_brand_banned_phrases_and_length_are_enforced()
    {
        Assert.Contains(V("Garantili sonuç!", Biz(WebsiteStatus.Active)).Errors, e => e.StartsWith("BANNED_PHRASE"));
        Assert.Contains(V("Çok özel teklif", Biz(WebsiteStatus.Active), banned: new[] { "Çok Özel" }).Errors, e => e.StartsWith("BANNED_PHRASE"));
        Assert.Contains(V(new string('a', 50), Biz(WebsiteStatus.Active), max: 10).Errors, e => e.StartsWith("TOO_LONG"));
        Assert.Contains(V("  ", Biz(WebsiteStatus.Active)).Errors, e => e.StartsWith("EMPTY_BODY"));
    }

    [Fact]
    public void A_clean_neutral_message_passes() =>
        Assert.True(V("Merhaba, sektörünüze uygun hazır tasarımlarımızı paylaşmak isteriz.", Biz(WebsiteStatus.Unverified)).IsValid);
}
