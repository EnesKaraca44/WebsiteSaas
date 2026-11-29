import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render } from '@testing-library/react'
import type { ReactElement } from 'react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { vi } from 'vitest'
import { setToken } from '../api/client'
import { AuthProvider } from '../auth/AuthContext'
import type { BusinessDetail, BusinessListItem, Draft } from '../api/types'

export interface Call { method: string; path: string; query: string; body: unknown; headers: Record<string, string> }
type Handler = unknown | ((c: Call) => unknown)
export interface Reply { __status: number; body?: unknown }

/** fetch'i yol tablosuyla taklit eder. Anahtar: "METHOD /yol". Bilinmeyen yol → 404. */
export function mockApi(routes: Record<string, Handler>) {
  const calls: Call[] = []
  vi.stubGlobal('fetch', vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = new URL(String(input), 'http://localhost')
    const method = (init?.method ?? 'GET').toUpperCase()
    const call: Call = {
      method, path: url.pathname, query: url.search,
      body: init?.body ? JSON.parse(String(init.body)) : undefined,
      headers: (init?.headers ?? {}) as Record<string, string>,
    }
    calls.push(call)
    const h = routes[`${method} ${url.pathname}`]
    if (h === undefined) return new Response(JSON.stringify({ title: 'yok' }), { status: 404 })
    const value = typeof h === 'function' ? (h as (c: Call) => unknown)(call) : h
    if (value && typeof value === 'object' && '__status' in value) {
      const r = value as Reply
      return new Response(r.body === undefined ? null : JSON.stringify(r.body), { status: r.__status })
    }
    return new Response(JSON.stringify(value), { status: 200 })
  }))
  return calls
}

export function renderApp(ui: ReactElement, { route = '/', path = '*', authed = true }: { route?: string; path?: string; authed?: boolean } = {}) {
  setToken(authed ? 'test-token' : null)
  const client = new QueryClient({ defaultOptions: { queries: { retry: false, staleTime: 0 }, mutations: { retry: false } } })
  return render(
    <QueryClientProvider client={client}>
      <MemoryRouter initialEntries={[route]}>
        <AuthProvider>
          <Routes><Route path={path} element={ui} /></Routes>
        </AuthProvider>
      </MemoryRouter>
    </QueryClientProvider>,
  )
}

export const paged = <T,>(items: T[], extra: Partial<{ page: number; pageSize: number; totalCount: number; totalPages: number }> = {}) => ({
  items, page: 1, pageSize: 25, totalCount: items.length, totalPages: 1, ...extra,
})

export const biz = (o: Partial<BusinessListItem> = {}): BusinessListItem => ({
  id: 'b1', name: 'Akasya Otel', cityName: 'Konya', sectorName: 'Otel', websiteStatus: 'Active', websiteKind: 'Own',
  websiteUrl: 'https://akasya.example', score: 55, contactAvailability: 'Available', matchedTemplate: 'Kayra Butik Otel',
  lastAnalysis: '2026-01-02T10:00:00Z', reviewStatus: 'Reviewed', isMock: false, conflictFlags: 0, provider: 'google_places',
  sourceRetrievedAt: '2026-01-01T10:00:00Z', ...o,
})

export const detail = (o: Partial<BusinessDetail> = {}, s: Partial<BusinessListItem> = {}): BusinessDetail => ({
  summary: biz(s), address: 'Merkez Mah. Konya', publicPhone: '0332 111 22 33', businessProfileUrl: null,
  lastVerifiedAt: '2026-01-02T10:00:00Z', digitalState: 'WebsiteActive', improvementSignals: [], isOperational: true,
  isSuppressed: false, analyses: [], contacts: [], score: { totalScore: 55, scoreVersion: 'rules-v1', sendingBlocked: true, evaluatedAt: '2026-01-02T10:00:00Z',
    items: [{ ruleCode: 'BUSINESS_ACTIVE', points: 15, explanation: 'Kaynak işletmeyi aktif bildiriyor.' }] },
  templateMatches: [], duplicates: [], consents: [], drafts: [], history: [], ...o,
})

export const draft = (o: Partial<Draft> = {}): Draft => ({
  id: 'd1', businessId: 'b1', businessName: 'Akasya Otel', templateId: null, channel: 'Email', subject: 'Konu', body: 'Merhaba, test mesajı.',
  demoUrl: null, status: 'PendingReview', promptVersion: 'v1', modelName: 'template-mock-v1', isManual: false, claims: [], warnings: [],
  isMock: false, createdAt: '2026-01-01T10:00:00Z', updatedAt: '2026-01-01T10:00:00Z', approvedBy: null, approvedAt: null,
  compliance: { passed: false, reasons: [{ code: 'SENDING_DISABLED', message: 'Gönderim sistem ayarında kapalı.' }, { code: 'CONSENT_NOT_GRANTED', message: 'İzin yok.' }] }, ...o,
})

export const systemInfo = { outreachSendingEnabled: false, discoveryProvider: 'mock', discoveryIsMock: true, analyzerProvider: 'mock', aiProvider: 'mock', pilotCities: ['Konya', 'Adana', 'Malatya'], usage: { provider: 'mock', month: '2026-01', used: 3, limit: 300 } }
