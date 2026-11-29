import { useMutation, useQuery, useQueryClient, type UseMutationOptions } from '@tanstack/react-query'
import { api } from './client'
import type {
  AnalysisListItem, AuditEntry, Brand, BusinessDetail, BusinessFilters, BusinessListItem, Campaign,
  CampaignPerformance, CampaignProgress, City, ConsentStatus, ContactChannel, CreateCampaignInput,
  DashboardSummary, DuplicateItem, Distributions, Draft, FailedJob, LegalReviewStatus, MessageStatus,
  OutreachLog, Paged, Sector, Suppression, SystemInfo, Template, TemplateInput, WebsiteStatus,
} from './types'

export const qk = {
  campaigns: ['campaigns'] as const,
  campaign: (id: string) => ['campaign', id] as const,
  progress: (id: string) => ['progress', id] as const,
  businesses: (f: BusinessFilters) => ['businesses', f] as const,
  business: (id: string) => ['business', id] as const,
}

const includeMockQuery = (includeMock: boolean) => ({ includeMock })

export const useSystemInfo = () => useQuery({ queryKey: ['system'], queryFn: () => api<SystemInfo>('/api/v1/system/info') })
export const useCities = () => useQuery({ queryKey: ['cities'], queryFn: () => api<City[]>('/api/v1/cities') })
export const useSectors = () => useQuery({ queryKey: ['sectors'], queryFn: () => api<Sector[]>('/api/v1/sectors') })
export const useTemplates = (includeInactive = false) =>
  useQuery({ queryKey: ['templates', includeInactive], queryFn: () => api<Template[]>('/api/v1/templates', { query: { includeInactive } }) })

export const useCampaigns = () => useQuery({ queryKey: qk.campaigns, queryFn: () => api<Campaign[]>('/api/v1/campaigns') })
export const useCampaign = (id: string) => useQuery({ queryKey: qk.campaign(id), queryFn: () => api<Campaign>(`/api/v1/campaigns/${id}`) })
export const useProgress = (id: string) =>
  useQuery({
    queryKey: qk.progress(id),
    queryFn: () => api<CampaignProgress>(`/api/v1/campaigns/${id}/progress`),
    refetchInterval: (q) => (q.state.data && ['Running', 'Paused'].includes(q.state.data.status) ? 2500 : false),
  })

export const useBusinesses = (filters: BusinessFilters) =>
  useQuery({
    queryKey: qk.businesses(filters),
    queryFn: () => api<Paged<BusinessListItem>>('/api/v1/businesses', { query: { ...filters } }),
    placeholderData: (prev) => prev,
  })
export const useBusiness = (id: string) =>
  useQuery({
    queryKey: qk.business(id),
    queryFn: () => api<BusinessDetail>(`/api/v1/businesses/${id}`),
    refetchInterval: (q) => {
      const s = q.state.data?.summary.websiteStatus
      return s === 'Pending' ? 3000 : false
    },
  })

export const useAnalyses = (status: WebsiteStatus | '', page: number) =>
  useQuery({
    queryKey: ['analyses', status, page],
    queryFn: () => api<Paged<AnalysisListItem>>('/api/v1/website-analyses', { query: { status, page, pageSize: 25 } }),
    placeholderData: (prev) => prev,
  })

export const useDrafts = (status: MessageStatus | '', page: number) =>
  useQuery({
    queryKey: ['drafts', status, page],
    queryFn: () => api<Paged<Draft>>('/api/v1/drafts', { query: { status, page, pageSize: 20 } }),
    placeholderData: (prev) => prev,
  })
export const useOutreachLogs = (page: number) =>
  useQuery({ queryKey: ['outreach', page], queryFn: () => api<Paged<OutreachLog>>('/api/v1/outreach/logs', { query: { page, pageSize: 25 } }) })
export const useSuppression = () => useQuery({ queryKey: ['suppression'], queryFn: () => api<Suppression[]>('/api/v1/suppression-list') })
export const useDuplicates = () => useQuery({ queryKey: ['duplicates'], queryFn: () => api<DuplicateItem[]>('/api/v1/duplicates') })
export const useFailedJobs = () => useQuery({ queryKey: ['failedJobs'], queryFn: () => api<FailedJob[]>('/api/v1/jobs/failed') })
export const useBrand = () => useQuery({ queryKey: ['brand'], queryFn: () => api<Brand>('/api/v1/settings/brand') })
export const useAudit = (page: number) =>
  useQuery({
    queryKey: ['audit', page],
    queryFn: () => api<{ items: AuditEntry[]; page: number; pageSize: number; totalCount: number }>('/api/v1/audit-logs', { query: { page, pageSize: 30 } }),
  })

export const useDashboard = (includeMock: boolean) => ({
  summary: useQuery({ queryKey: ['dash-summary', includeMock], queryFn: () => api<DashboardSummary>('/api/v1/dashboard/summary', { query: includeMockQuery(includeMock) }) }),
  dist: useQuery({ queryKey: ['dash-dist', includeMock], queryFn: () => api<Distributions>('/api/v1/dashboard/lead-distribution', { query: includeMockQuery(includeMock) }) }),
  perf: useQuery({ queryKey: ['dash-perf', includeMock], queryFn: () => api<CampaignPerformance[]>('/api/v1/dashboard/campaign-performance', { query: includeMockQuery(includeMock) }) }),
})

/** Mutasyon + ilgili sorguları yenileme. */
export function useAction<TVars = void, TData = unknown>(
  fn: (vars: TVars) => Promise<TData>,
  invalidate: (readonly unknown[])[] = [],
  options?: Omit<UseMutationOptions<TData, Error, TVars>, 'mutationFn'>,
) {
  const qc = useQueryClient()
  return useMutation<TData, Error, TVars>({
    ...options,
    mutationFn: fn,
    onSuccess: async (data, vars, ctx, mutation) => {
      await Promise.all(invalidate.map((key) => qc.invalidateQueries({ queryKey: key })))
      await options?.onSuccess?.(data, vars, ctx, mutation)
    },
  })
}

// ---- API çağrıları ----
export const createCampaign = (b: CreateCampaignInput) => api<Campaign>('/api/v1/campaigns', { method: 'POST', body: b })
export const campaignAction = (id: string, action: 'start' | 'pause' | 'resume' | 'cancel') =>
  api(`/api/v1/campaigns/${id}/${action}`, { method: 'POST' })
export const reanalyze = (id: string) => api(`/api/v1/businesses/${id}/reanalyze`, { method: 'POST' })
export const confirmNoWebsite = (id: string, note: string) =>
  api(`/api/v1/businesses/${id}/confirm-no-website`, { method: 'POST', body: { note } })
export const markReviewed = (id: string) => api(`/api/v1/businesses/${id}`, { method: 'PATCH', body: { reviewStatus: 'Reviewed' } })
export const suppressBusiness = (id: string, reason: string, channel?: ContactChannel | null) =>
  api(`/api/v1/businesses/${id}/suppress`, { method: 'POST', body: { reason, channel: channel ?? null } })
export const recordConsent = (id: string, b: { channel: ContactChannel; consentStatus: ConsentStatus; consentSource: string; evidenceReference: string; legalBasisReviewStatus: LegalReviewStatus; iysStatus: string }) =>
  api(`/api/v1/businesses/${id}/consent`, { method: 'POST', body: b })
export const selectTemplate = (id: string, templateId: string | null) =>
  api(`/api/v1/businesses/${id}/template-match`, { method: 'POST', body: { templateId } })
export const createDraft = (id: string, b: { channel: ContactChannel; includeDemoUrl: boolean; templateId?: string | null; manualBody?: string; manualSubject?: string }) =>
  api<Draft>(`/api/v1/businesses/${id}/drafts`, { method: 'POST', body: b })
export const updateDraft = (id: string, b: { subject: string | null; body: string; demoUrl?: string | null }) =>
  api<Draft>(`/api/v1/drafts/${id}`, { method: 'PUT', body: b })
export const draftAction = (id: string, action: 'submit-review' | 'approve' | 'reject', body?: unknown) =>
  api<Draft>(`/api/v1/drafts/${id}/${action}`, { method: 'POST', body })
export const sendDraft = (id: string, key: string) =>
  api<OutreachLog>(`/api/v1/outreach/${id}/send`, { method: 'POST', headers: { 'Idempotency-Key': key } })
export const saveTemplate = (id: string | null, b: TemplateInput) =>
  api<Template>(id ? `/api/v1/templates/${id}` : '/api/v1/templates', { method: id ? 'PUT' : 'POST', body: b })
export const deactivateTemplate = (id: string) => api(`/api/v1/templates/${id}`, { method: 'DELETE' })
export const resolveDuplicate = (id: string, merge: boolean) => api(`/api/v1/duplicates/${id}/resolve`, { method: 'POST', body: { merge } })
export const retryJob = (type: string, id: string) => api(`/api/v1/jobs/${type}/${id}/retry`, { method: 'POST' })
export const saveBrand = (b: Partial<Brand>) => api<Brand>('/api/v1/settings/brand', { method: 'PUT', body: b })
export const addCity = (name: string, region?: string) => api<City>('/api/v1/cities', { method: 'POST', body: { name, region: region || null } })
export const addSector = (name: string, searchKeywords: string[]) => api<Sector>('/api/v1/sectors', { method: 'POST', body: { name, searchKeywords } })
