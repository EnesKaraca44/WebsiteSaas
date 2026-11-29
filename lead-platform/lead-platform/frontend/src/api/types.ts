// Backend DTO'larının (camelCase, enum = string) karşılığı.

export type WebsiteStatus = 'Pending' | 'Active' | 'NotFound' | 'Inaccessible' | 'Unverified'
export type WebsiteKind = 'None' | 'Own' | 'SocialOnly'
export type ReviewStatus = 'NeedsReview' | 'Reviewed'
export type CampaignStatus = 'Draft' | 'Running' | 'Paused' | 'Completed' | 'Cancelled' | 'Failed'
export type AnalysisProfile = 'Basic' | 'Standard' | 'Deep'
export type JobStatus = 'Pending' | 'Running' | 'Completed' | 'Failed' | 'RetryScheduled' | 'Cancelled'
export type MessageStatus =
  | 'Draft' | 'PendingReview' | 'Approved' | 'Rejected' | 'Blocked'
  | 'Queued' | 'Sent' | 'Failed' | 'Cancelled' | 'Suppressed'
export type ContactChannel = 'Email' | 'Phone' | 'WhatsApp' | 'Sms' | 'Instagram' | 'Other'
export type ConsentStatus = 'Unknown' | 'Granted' | 'Denied' | 'Revoked'
export type LegalReviewStatus = 'NotReviewed' | 'Approved' | 'Rejected'
export type TemplateMatchStatus = 'Suggested' | 'Accepted' | 'Rejected' | 'NoTemplate'
export type DigitalState =
  | 'NoWebsiteEvidence' | 'NoWebsiteVerified' | 'WebsiteActive' | 'WebsiteInaccessible'
  | 'WebsiteNeedsReview' | 'WebsitePotentialImprovement' | 'NotEnoughData'

export interface Paged<T> {
  items: T[]
  page: number
  pageSize: number
  totalCount: number
  totalPages: number
}

export interface City { id: string; name: string; countryCode: string; region: string | null; isActive: boolean; isSeed: boolean }
export interface Sector { id: string; name: string; slug: string; description: string | null; searchKeywords: string[]; isActive: boolean; isSeed: boolean }
export interface NamedRef { id: string; name: string }

export interface Campaign {
  id: string; name: string; status: CampaignStatus; analysisProfile: AnalysisProfile
  maxResultsPerCombination: number | null; note: string | null; createdAt: string
  startedAt: string | null; completedAt: string | null; cities: NamedRef[]; sectors: NamedRef[]; provider: string
}
export interface CreateCampaignInput {
  name: string; cityIds: string[]; sectorIds: string[]; analysisProfile: AnalysisProfile
  maxResultsPerCombination?: number | null; note?: string | null
}
export interface JobCounts { total: number; pending: number; running: number; completed: number; failed: number; cancelled: number; retryScheduled: number }
export interface JobIssue { type: string; jobId: string; status: JobStatus; code: string | null; message: string | null; context: string | null }
export interface CampaignProgress {
  campaignId: string; status: CampaignStatus; discovery: JobCounts; analysis: JobCounts
  businessesFound: number; itemsFromProvider: number; duplicatesSkipped: number; percent: number; issues: JobIssue[]
}

export interface BusinessListItem {
  id: string; name: string; cityName: string | null; sectorName: string | null
  websiteStatus: WebsiteStatus; websiteKind: WebsiteKind; websiteUrl: string | null
  score: number | null; contactAvailability: 'Available' | 'None'; matchedTemplate: string | null
  lastAnalysis: string | null; reviewStatus: ReviewStatus; isMock: boolean; conflictFlags: number
  provider: string; sourceRetrievedAt: string
}
export interface BusinessFilters {
  cityId?: string; sectorId?: string; websiteStatus?: WebsiteStatus | ''; scoreMin?: number; scoreMax?: number
  campaignId?: string; contactAvailability?: string; reviewStatus?: ReviewStatus | ''; dataSource?: string
  search?: string; page?: number; pageSize?: number; sort?: string
}
export interface Analysis {
  id: string; status: WebsiteStatus; finalUrl: string | null; httpStatusCode: number | null; pageTitle: string | null
  metaDescription: string | null; hasContactPage: boolean | null; hasServicesPage: boolean | null
  hasAboutPage: boolean | null; hasBookingFlow: boolean | null; mobileViewportStatus: string
  failureKind: string | null; confidence: string; warnings: string[]; evidence: Record<string, unknown>
  checkedAt: string; analyzerVersion: string; isMock: boolean; isManual: boolean
}
export interface AnalysisListItem {
  id: string; businessId: string; businessName: string; status: WebsiteStatus; failureKind: string | null
  confidence: string; httpStatusCode: number | null; mobileViewportStatus: string; checkedAt: string; isMock: boolean; isManual: boolean
}
export interface Contact { id: string; channel: ContactChannel; value: string; isPublicBusinessContact: boolean; verificationStatus: string; sourceUrl: string | null; retrievedAt: string }
export interface ScoreItem { ruleCode: string; points: number; explanation: string }
export interface Score { totalScore: number; scoreVersion: string; items: ScoreItem[]; sendingBlocked: boolean; evaluatedAt: string }
export interface TemplateMatch { id: string; templateId: string | null; templateName: string | null; demoUrl: string | null; matchScore: number; matchReason: string; status: TemplateMatchStatus }
export interface DuplicateItem { id: string; otherBusinessId: string; otherName: string; reason: string; similarity: number; status: string }
export interface Consent { id: string; channel: ContactChannel; consentStatus: ConsentStatus; consentSource: string | null; evidenceReference: string | null; legalBasisReviewStatus: LegalReviewStatus; iysStatus: string | null; capturedAt: string | null }
export interface HistoryItem { at: string; action: string; userId: string | null; result: string | null }
export interface DraftSummary { id: string; channel: ContactChannel; status: MessageStatus; updatedAt: string }
export interface BusinessDetail {
  summary: BusinessListItem; address: string | null; publicPhone: string | null; businessProfileUrl: string | null
  lastVerifiedAt: string | null; digitalState: DigitalState; improvementSignals: string[]; isOperational: boolean
  isSuppressed: boolean; analyses: Analysis[]; contacts: Contact[]; score: Score | null
  templateMatches: TemplateMatch[]; duplicates: DuplicateItem[]; consents: Consent[]; drafts: DraftSummary[]; history: HistoryItem[]
}

export interface Template {
  id: string; name: string; sectorId: string; sectorName: string | null; description: string | null
  previewImageUrl: string | null; demoUrl: string | null; portfolioUrl: string | null; sourcePath: string | null
  features: string[]; variant: string | null; isActive: boolean; isSeed: boolean; createdAt: string; updatedAt: string
}
export interface TemplateInput {
  name: string; sectorId: string; description?: string | null; previewImageUrl?: string | null
  demoUrl?: string | null; portfolioUrl?: string | null; features?: string[]; variant?: string | null; isActive: boolean
}

export interface ComplianceReason { code: string; message: string }
export interface Compliance { passed: boolean; reasons: ComplianceReason[] }
export interface Draft {
  id: string; businessId: string; businessName: string; templateId: string | null; channel: ContactChannel
  subject: string | null; body: string; demoUrl: string | null; status: MessageStatus; promptVersion: string
  modelName: string; isManual: boolean; claims: string[]; warnings: string[]; isMock: boolean
  createdAt: string; updatedAt: string; approvedBy: string | null; approvedAt: string | null; compliance: Compliance
}
export interface OutreachLog {
  id: string; businessId: string; businessName: string; messageDraftId: string; channel: ContactChannel
  status: MessageStatus; providerMessageId: string | null; attemptedAt: string; sentAt: string | null
  failureCode: string | null; failureMessage: string | null
}
export interface Suppression { id: string; businessId: string; businessName: string; channel: ContactChannel | null; reason: string; createdBy: string; createdAt: string }

export interface DashboardSummary {
  totalBusinesses: number; analyzed: number; noWebsiteVerified: number; improvementOpportunities: number
  socialOnly: number; needsReview: number; pendingDuplicateReviews: number; pendingReviewDrafts: number
  blockedOutreach: number; includesMock: boolean; mockBusinesses: number
}
export interface CountItem { label: string; count: number }
export interface Distributions { byCity: CountItem[]; bySector: CountItem[]; byWebsiteStatus: CountItem[]; scoreBuckets: CountItem[] }
export interface CampaignPerformance { id: string; name: string; status: CampaignStatus; businesses: number; analyzed: number; noWebsiteVerified: number; avgScore: number }

export interface SystemInfo {
  outreachSendingEnabled: boolean; discoveryProvider: string; discoveryIsMock: boolean
  analyzerProvider: string; aiProvider: string; pilotCities: string[]
  usage: { provider: string; month: string; used: number; limit: number }
}
export interface ScoringWeights {
  websiteNotFoundVerified: number; websiteImprovement: number; businessActive: number; publicContact: number
  templateAvailable: number; dataVerified: number; socialOnly: number; duplicateConflict: number
}
export interface Brand {
  brandName: string; intro: string; services: string[]; tone: string; signature: string; portfolioUrl: string | null
  bannedPhrases: string[]; defaultMessageTemplate: string | null; scoringWeights: ScoringWeights; updatedAt: string
}
export interface FailedJob { type: 'discovery' | 'analysis'; id: string; campaignId: string | null; status: JobStatus; attemptCount: number; errorCode: string | null; errorMessage: string | null }
export interface AuditEntry { id: string; createdAt: string; userId: string | null; action: string; entityType: string; entityId: string | null; result: string | null }
