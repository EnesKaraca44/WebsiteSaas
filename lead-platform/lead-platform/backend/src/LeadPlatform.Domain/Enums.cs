namespace LeadPlatform.Domain;

public enum CampaignStatus { Draft, Running, Paused, Completed, Cancelled, Failed }
public enum AnalysisProfile { Basic, Standard, Deep }
public enum JobStatus { Pending, Running, Completed, Failed, RetryScheduled, Cancelled }

/// <summary>
/// Web sitesi durumu. NotFound yalnizca tekrarlanabilir kanitla verilir; bos alan Unverified'dir.
/// </summary>
public enum WebsiteStatus { Pending, Active, NotFound, Inaccessible, Unverified }

/// <summary>Kaynakta gelen website alaninin turu. SocialOnly: yalnizca sosyal medya linki.</summary>
public enum WebsiteKind { None, Own, SocialOnly }

public enum ReviewStatus { NeedsReview, Reviewed }
public enum MessageStatus { Draft, PendingReview, Approved, Rejected, Blocked, Queued, Sent, Failed, Cancelled, Suppressed }
public enum ContactChannel { Email, Phone, WhatsApp, Sms, Instagram, Other }
public enum ConsentStatus { Unknown, Granted, Denied, Revoked }
public enum LegalReviewStatus { NotReviewed, Approved, Rejected }
public enum TemplateMatchStatus { Suggested, Accepted, Rejected, NoTemplate }
public enum DuplicateStatus { Pending, Merged, Dismissed }
public enum UserRole { Admin, Operator }
