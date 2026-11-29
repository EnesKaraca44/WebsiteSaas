import { useEffect, useRef, type ReactNode } from 'react'
import type { CampaignStatus, DigitalState, JobStatus, MessageStatus, WebsiteStatus } from '../api/types'

type Tone = 'ok' | 'warn' | 'bad' | 'neutral' | 'accent'

const toneClass: Record<Tone, string> = {
  ok: 'bg-ok-soft text-ok',
  warn: 'bg-warn-soft text-warn',
  bad: 'bg-bad-soft text-bad',
  neutral: 'bg-bg text-muted border border-line',
  accent: 'bg-accent-soft text-accent',
}

/** Renk tek başına durum anlatmaz: her rozette ikon + metin vardır. */
export function Badge({ tone = 'neutral', icon, children, title }: { tone?: Tone; icon?: string; children: ReactNode; title?: string }) {
  return (
    <span title={title} className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium ${toneClass[tone]}`}>
      {icon && <span aria-hidden="true">{icon}</span>}
      {children}
    </span>
  )
}

export const websiteStatusMeta: Record<WebsiteStatus, { label: string; tone: Tone; icon: string; hint: string }> = {
  Active: { label: 'Aktif', tone: 'ok', icon: '✓', hint: 'Site açıldı ve geçerli içerik gözlendi.' },
  NotFound: { label: 'Site yok (doğrulandı)', tone: 'bad', icon: '✕', hint: 'Tekrarlanabilir kontrollerle veya elle doğrulandı.' },
  Inaccessible: { label: 'Erişilemiyor', tone: 'warn', icon: '!', hint: 'DNS, TLS, zaman aşımı veya 403/5xx. Kesin "yok" değildir.' },
  Unverified: { label: 'Doğrulanmadı', tone: 'neutral', icon: '?', hint: 'Yeterli kanıt yok. "Site yok" anlamına gelmez.' },
  Pending: { label: 'Beklemede', tone: 'accent', icon: '…', hint: 'Analiz henüz yapılmadı.' },
}

export function WebsiteStatusBadge({ status }: { status: WebsiteStatus }) {
  const m = websiteStatusMeta[status]
  return <Badge tone={m.tone} icon={m.icon} title={m.hint}>{m.label}</Badge>
}

export const digitalStateLabel: Record<DigitalState, string> = {
  NoWebsiteEvidence: 'Web sitesi kanıtı yok (doğrulama gerekli)',
  NoWebsiteVerified: 'Web sitesi yok (doğrulandı)',
  WebsiteActive: 'Web sitesi aktif',
  WebsiteInaccessible: 'Web sitesine erişilemiyor',
  WebsiteNeedsReview: 'Web sitesi incelemede',
  WebsitePotentialImprovement: 'Web sitesi var — iyileştirme fırsatı',
  NotEnoughData: 'Yetersiz veri',
}

export function MockBadge() {
  return <Badge tone="warn" icon="⚑" title="Örnek (mock) veri; gerçek müşteri adayı değildir.">MOCK</Badge>
}

const campaignMeta: Record<CampaignStatus, { label: string; tone: Tone; icon: string }> = {
  Draft: { label: 'Taslak', tone: 'neutral', icon: '✎' },
  Running: { label: 'Çalışıyor', tone: 'accent', icon: '▶' },
  Paused: { label: 'Durduruldu', tone: 'warn', icon: '❚❚' },
  Completed: { label: 'Tamamlandı', tone: 'ok', icon: '✓' },
  Cancelled: { label: 'İptal', tone: 'neutral', icon: '■' },
  Failed: { label: 'Başarısız', tone: 'bad', icon: '✕' },
}
export function CampaignStatusBadge({ status }: { status: CampaignStatus }) {
  const m = campaignMeta[status]
  return <Badge tone={m.tone} icon={m.icon}>{m.label}</Badge>
}

const messageMeta: Record<MessageStatus, { label: string; tone: Tone; icon: string }> = {
  Draft: { label: 'Taslak', tone: 'neutral', icon: '✎' },
  PendingReview: { label: 'İnceleme bekliyor', tone: 'accent', icon: '…' },
  Approved: { label: 'Onaylandı', tone: 'ok', icon: '✓' },
  Rejected: { label: 'Reddedildi', tone: 'bad', icon: '✕' },
  Blocked: { label: 'Engellendi', tone: 'bad', icon: '⛔' },
  Queued: { label: 'Kuyrukta', tone: 'accent', icon: '…' },
  Sent: { label: 'Gönderildi', tone: 'ok', icon: '✓' },
  Failed: { label: 'Başarısız', tone: 'bad', icon: '✕' },
  Cancelled: { label: 'İptal', tone: 'neutral', icon: '■' },
  Suppressed: { label: 'İletişim istemiyor', tone: 'bad', icon: '⛔' },
}
export function MessageStatusBadge({ status }: { status: MessageStatus }) {
  const m = messageMeta[status]
  return <Badge tone={m.tone} icon={m.icon}>{m.label}</Badge>
}
export const messageStatusLabel = (s: MessageStatus) => messageMeta[s].label

export function JobStatusBadge({ status }: { status: JobStatus }) {
  const map: Record<JobStatus, [string, Tone, string]> = {
    Pending: ['Bekliyor', 'neutral', '…'], Running: ['Çalışıyor', 'accent', '▶'], Completed: ['Bitti', 'ok', '✓'],
    Failed: ['Başarısız', 'bad', '✕'], RetryScheduled: ['Yeniden denenecek', 'warn', '↻'], Cancelled: ['İptal', 'neutral', '■'],
  }
  const [label, tone, icon] = map[status]
  return <Badge tone={tone} icon={icon}>{label}</Badge>
}

export function ScoreBadge({ score }: { score: number | null }) {
  if (score === null) return <span className="text-muted">—</span>
  const tone: Tone = score >= 70 ? 'ok' : score >= 40 ? 'accent' : 'neutral'
  return <Badge tone={tone}>{score}/100</Badge>
}

export function Card({ title, actions, children, className = '' }: { title?: ReactNode; actions?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={`rounded-xl border border-line bg-surface ${className}`}>
      {(title || actions) && (
        <header className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3">
          <h2 className="text-sm font-semibold">{title}</h2>
          <div className="flex gap-2">{actions}</div>
        </header>
      )}
      <div className="p-4">{children}</div>
    </section>
  )
}

export function PageHeader({ title, subtitle, actions }: { title: string; subtitle?: ReactNode; actions?: ReactNode }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-xl font-semibold">{title}</h1>
        {subtitle && <p className="mt-0.5 text-muted">{subtitle}</p>}
      </div>
      <div className="flex flex-wrap gap-2">{actions}</div>
    </div>
  )
}

export function Spinner({ label = 'Yükleniyor…' }: { label?: string }) {
  return (
    <div role="status" aria-live="polite" className="flex items-center gap-2 p-6 text-muted">
      <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-line border-t-accent" aria-hidden="true" />
      {label}
    </div>
  )
}

export function EmptyState({ title, hint, action }: { title: string; hint?: string; action?: ReactNode }) {
  return (
    <div className="rounded-xl border border-dashed border-line p-8 text-center">
      <p className="font-medium">{title}</p>
      {hint && <p className="mt-1 text-muted">{hint}</p>}
      {action && <div className="mt-3">{action}</div>}
    </div>
  )
}

export function ErrorState({ error, onRetry }: { error: unknown; onRetry?: () => void }) {
  const msg = error instanceof Error ? error.message : 'Bilinmeyen hata.'
  return (
    <div role="alert" className="rounded-xl border border-bad bg-bad-soft p-4 text-bad">
      <p className="font-medium">⚠ Bir hata oluştu</p>
      <p className="mt-1">{msg}</p>
      {onRetry && <button type="button" className="btn mt-3" onClick={onRetry}>Yeniden dene</button>}
    </div>
  )
}

export function Notice({ tone = 'warn', children }: { tone?: 'warn' | 'bad' | 'ok' | 'accent'; children: ReactNode }) {
  const icon = { warn: '⚠', bad: '⛔', ok: '✓', accent: 'ℹ' }[tone]
  return (
    <div role={tone === 'bad' ? 'alert' : 'status'} className={`flex gap-2 rounded-lg px-3 py-2 ${toneClass[tone]}`}>
      <span aria-hidden="true">{icon}</span>
      <div>{children}</div>
    </div>
  )
}

export function Pagination({ page, totalPages, totalCount, onPage }: { page: number; totalPages: number; totalCount: number; onPage: (p: number) => void }) {
  return (
    <nav aria-label="Sayfalama" className="mt-3 flex items-center justify-between text-muted">
      <span>{totalCount} kayıt · Sayfa {Math.min(page, Math.max(totalPages, 1))} / {Math.max(totalPages, 1)}</span>
      <div className="flex gap-2">
        <button type="button" className="btn" disabled={page <= 1} onClick={() => onPage(page - 1)}>Önceki</button>
        <button type="button" className="btn" disabled={page >= totalPages} onClick={() => onPage(page + 1)}>Sonraki</button>
      </div>
    </nav>
  )
}

export function Field({ label, error, hint, children, htmlFor }: { label: string; error?: string; hint?: string; children: ReactNode; htmlFor?: string }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1 block text-sm font-medium">{label}</label>
      {children}
      {hint && !error && <p className="mt-1 text-xs text-muted">{hint}</p>}
      {error && <p role="alert" className="mt-1 text-xs text-bad"><span aria-hidden="true">⚠</span> {error}</p>}
    </div>
  )
}

/** Tehlikeli işlemler için onay penceresi (yerel <dialog>; klavye ve odak yönetimi tarayıcıdan). */
export function ConfirmDialog({
  open, title, children, confirmLabel = 'Onayla', danger, busy, onConfirm, onCancel, confirmDisabled,
}: {
  open: boolean; title: string; children?: ReactNode; confirmLabel?: string; danger?: boolean; busy?: boolean
  onConfirm: () => void; onCancel: () => void; confirmDisabled?: boolean
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) {
      if (typeof d.showModal === 'function') d.showModal()
      else d.setAttribute('open', '')
    }
    if (!open && d.open) d.close?.()
  }, [open])
  if (!open) return null
  return (
    <dialog ref={ref} onCancel={(e) => { e.preventDefault(); onCancel() }} aria-labelledby="dlg-title"
      className="m-auto w-[min(32rem,92vw)] rounded-xl border border-line bg-surface p-0 text-ink backdrop:bg-black/40">
      <div className="p-5">
        <h2 id="dlg-title" className="text-base font-semibold">{title}</h2>
        <div className="mt-3">{children}</div>
        <div className="mt-5 flex justify-end gap-2">
          <button type="button" className="btn" onClick={onCancel} disabled={busy}>Vazgeç</button>
          <button type="button" className={`btn ${danger ? 'btn-danger' : 'btn-primary'}`} onClick={onConfirm} disabled={busy || confirmDisabled}>
            {busy ? 'İşleniyor…' : confirmLabel}
          </button>
        </div>
      </div>
    </dialog>
  )
}

export const fmtDate = (iso: string | null | undefined) =>
  iso ? new Date(iso).toLocaleString('tr-TR', { dateStyle: 'short', timeStyle: 'short' }) : '—'

export const channelLabel: Record<string, string> = {
  Email: 'E-posta', Phone: 'Telefon', WhatsApp: 'WhatsApp', Sms: 'SMS', Instagram: 'Instagram', Other: 'Diğer',
}
export const profileLabel: Record<string, string> = { Basic: 'Temel', Standard: 'Standart', Deep: 'Derin' }
