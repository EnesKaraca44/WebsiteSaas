// İnce fetch sarmalayıcı: token, hata ayrıştırma, 401 yönetimi.
// Token sessionStorage'da tutulur (sekme kapanınca silinir); XSS riskine karşı localStorage kullanılmaz.

const BASE = import.meta.env.VITE_API_BASE ?? ''
const TOKEN_KEY = 'lp_token'

export class ApiError extends Error {
  status: number
  code?: string
  errors?: Record<string, string[]>
  correlationId?: string
  constructor(status: number, message: string, code?: string, errors?: Record<string, string[]>, correlationId?: string) {
    super(message)
    this.status = status
    this.code = code
    this.errors = errors
    this.correlationId = correlationId
  }
}

export function getToken(): string | null {
  try {
    return sessionStorage.getItem(TOKEN_KEY)
  } catch {
    return null
  }
}

export function setToken(token: string | null) {
  try {
    if (token) sessionStorage.setItem(TOKEN_KEY, token)
    else sessionStorage.removeItem(TOKEN_KEY)
  } catch {
    /* depolama yoksa oturum yalnızca bellekte kalmaz; kullanıcı yeniden giriş yapar */
  }
}

let onUnauthorized: (() => void) | null = null
export function setUnauthorizedHandler(fn: (() => void) | null) {
  onUnauthorized = fn
}

type Query = Record<string, string | number | boolean | undefined | null>

export function buildQuery(query?: Query): string {
  if (!query) return ''
  const p = new URLSearchParams()
  for (const [k, v] of Object.entries(query)) {
    if (v === undefined || v === null || v === '') continue
    p.set(k, String(v))
  }
  const s = p.toString()
  return s ? `?${s}` : ''
}

export interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  body?: unknown
  query?: Query
  headers?: Record<string, string>
  signal?: AbortSignal
}

export async function api<T = void>(path: string, opts: RequestOptions = {}): Promise<T> {
  const headers: Record<string, string> = { Accept: 'application/json', ...opts.headers }
  const token = getToken()
  if (token) headers.Authorization = `Bearer ${token}`
  if (opts.body !== undefined) headers['Content-Type'] = 'application/json'

  let res: Response
  try {
    res = await fetch(`${BASE}${path}${buildQuery(opts.query)}`, {
      method: opts.method ?? 'GET',
      headers,
      body: opts.body !== undefined ? JSON.stringify(opts.body) : undefined,
      signal: opts.signal,
    })
  } catch {
    throw new ApiError(0, 'Sunucuya ulaşılamadı. Bağlantınızı kontrol edin.', 'NETWORK_ERROR')
  }

  if (res.status === 401 && token) {
    setToken(null)
    onUnauthorized?.()
  }
  if (res.status === 204 || res.status === 202) return undefined as T

  const text = await res.text()
  let data: unknown = undefined
  if (text) {
    try {
      data = JSON.parse(text)
    } catch {
      data = undefined
    }
  }
  if (!res.ok) {
    const p = (data ?? {}) as { title?: string; message?: string; code?: string; errors?: Record<string, string[]>; correlationId?: string }
    throw new ApiError(
      res.status,
      p.title ?? p.message ?? `İstek başarısız (${res.status}).`,
      p.code,
      p.errors,
      p.correlationId,
    )
  }
  return data as T
}

/** Hata mesajını alan hatalarıyla birlikte kullanıcıya gösterilecek metne çevirir. */
export function errorText(e: unknown): string {
  if (e instanceof ApiError) {
    const fields = e.errors ? Object.values(e.errors).flat().join(' ') : ''
    return fields ? `${e.message} ${fields}` : e.message
  }
  return e instanceof Error ? e.message : 'Bilinmeyen hata.'
}
