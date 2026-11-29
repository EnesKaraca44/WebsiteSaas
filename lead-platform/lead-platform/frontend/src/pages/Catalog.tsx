import { useState } from 'react'
import { Link } from 'react-router-dom'
import { errorText } from '../api/client'
import { deactivateTemplate, saveTemplate, useAction, useAnalyses, useSectors, useTemplates } from '../api/hooks'
import type { Template, WebsiteStatus } from '../api/types'
import {
  Badge, Card, ConfirmDialog, EmptyState, ErrorState, Field, MockBadge, Notice, PageHeader, Pagination, Spinner,
  WebsiteStatusBadge, fmtDate, websiteStatusMeta,
} from '../components/ui'

export function AnalysisList() {
  const [status, setStatus] = useState<WebsiteStatus | ''>('')
  const [page, setPage] = useState(1)
  const q = useAnalyses(status, page)
  return (
    <div>
      <PageHeader title="Web Sitesi Analizleri" subtitle="Playwright/HTTP kontrol sonuçları. Sonuçlar inceleme sinyalidir, kesin kalite hükmü değildir." />
      <label className="mb-3 block max-w-xs">Durum
        <select className="input mt-1" value={status} onChange={(e) => { setStatus(e.target.value as WebsiteStatus | ''); setPage(1) }}>
          <option value="">Tümü</option>
          {(Object.keys(websiteStatusMeta) as WebsiteStatus[]).map((s) => <option key={s} value={s}>{websiteStatusMeta[s].label}</option>)}
        </select>
      </label>
      {q.isLoading && <Spinner />}
      {q.isError && <ErrorState error={q.error} onRetry={() => q.refetch()} />}
      {q.data?.items.length === 0 && <EmptyState title="Analiz kaydı yok" hint="Kampanya çalıştığında kendi web sitesi olan işletmeler analiz edilir." />}
      {q.data && q.data.items.length > 0 && (
        <>
          <div className="table-wrap rounded-xl border border-line bg-surface">
            <table className="grid">
              <thead><tr><th>İşletme</th><th>Durum</th><th>Tür / HTTP</th><th>Güven</th><th>Mobil</th><th>Zaman</th></tr></thead>
              <tbody>{q.data.items.map((a) => (
                <tr key={a.id}>
                  <td><Link className="text-accent underline" to={`/isletmeler/${a.businessId}`}>{a.businessName}</Link> {a.isMock && <MockBadge />}</td>
                  <td><WebsiteStatusBadge status={a.status} /> {a.isManual && <Badge tone="accent">Elle</Badge>}</td>
                  <td>{a.failureKind ?? '—'} {a.httpStatusCode ? `· ${a.httpStatusCode}` : ''}</td>
                  <td>{a.confidence}</td><td>{a.mobileViewportStatus}</td><td>{fmtDate(a.checkedAt)}</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
          <Pagination page={q.data.page} totalPages={q.data.totalPages} totalCount={q.data.totalCount} onPage={setPage} />
        </>
      )}
    </div>
  )
}

interface TForm { name: string; sectorId: string; description: string; demoUrl: string; portfolioUrl: string; previewImageUrl: string; features: string; variant: string }
const emptyForm = (sectorId = ''): TForm => ({ name: '', sectorId, description: '', demoUrl: '', portfolioUrl: '', previewImageUrl: '', features: '', variant: '' })

function TemplateDialog({ initial, editing, onClose }: { initial: TForm; editing: Template | null; onClose: () => void }) {
  const sectors = useSectors()
  const [f, setF] = useState(initial)
  const [err, setErr] = useState<string | null>(null)
  const [fieldErr, setFieldErr] = useState<Record<string, string>>({})
  const save = useAction(() => saveTemplate(editing?.id ?? null, {
    name: f.name.trim(), sectorId: f.sectorId, description: f.description || null, demoUrl: f.demoUrl.trim() || null,
    portfolioUrl: f.portfolioUrl.trim() || null, previewImageUrl: f.previewImageUrl.trim() || null,
    features: f.features.split(',').map((x) => x.trim()).filter(Boolean), variant: f.variant || null, isActive: true,
  }), [['templates']], { onSuccess: onClose, onError: (e) => setErr(errorText(e)) })

  const validate = () => {
    const e: Record<string, string> = {}
    if (!f.name.trim()) e.name = 'Ad zorunlu.'
    if (!f.sectorId) e.sectorId = 'Sektör seçin.'
    for (const k of ['demoUrl', 'portfolioUrl', 'previewImageUrl'] as const)
      if (f[k].trim() && !/^https?:\/\/\S+$/i.test(f[k].trim())) e[k] = 'http:// veya https:// ile başlayan geçerli bir adres girin.'
    setFieldErr(e)
    return Object.keys(e).length === 0
  }

  return (
    <ConfirmDialog open title={editing ? 'Tasarımı düzenle' : 'Yeni tasarım'} confirmLabel="Kaydet" busy={save.isPending}
      onConfirm={() => validate() && save.mutate()} onCancel={onClose}>
      {err && <div className="mb-3"><Notice tone="bad">{err}</Notice></div>}
      <div className="space-y-3">
        <Field label="Ad" htmlFor="t-name" error={fieldErr.name}><input id="t-name" className="input" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></Field>
        <Field label="Sektör" htmlFor="t-sector" error={fieldErr.sectorId}>
          <select id="t-sector" className="input" value={f.sectorId} onChange={(e) => setF({ ...f, sectorId: e.target.value })}>
            <option value="">Seçin…</option>{sectors.data?.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
        </Field>
        <Field label="Gerçek demo URL (boş bırakılabilir)" htmlFor="t-demo" error={fieldErr.demoUrl} hint="Yalnızca gerçekten yayında olan adres. Boşsa mesajlara bağlantı eklenmez.">
          <input id="t-demo" className="input" value={f.demoUrl} onChange={(e) => setF({ ...f, demoUrl: e.target.value })} />
        </Field>
        <Field label="Portföy URL" htmlFor="t-port" error={fieldErr.portfolioUrl}><input id="t-port" className="input" value={f.portfolioUrl} onChange={(e) => setF({ ...f, portfolioUrl: e.target.value })} /></Field>
        <Field label="Önizleme görseli URL" htmlFor="t-img" error={fieldErr.previewImageUrl}><input id="t-img" className="input" value={f.previewImageUrl} onChange={(e) => setF({ ...f, previewImageUrl: e.target.value })} /></Field>
        <Field label="Özellikler (virgülle)" htmlFor="t-feat"><input id="t-feat" className="input" value={f.features} onChange={(e) => setF({ ...f, features: e.target.value })} /></Field>
        <Field label="Açıklama" htmlFor="t-desc"><textarea id="t-desc" rows={2} className="input" value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} /></Field>
        <Field label="Tür" htmlFor="t-var"><select id="t-var" className="input" value={f.variant} onChange={(e) => setF({ ...f, variant: e.target.value })}><option value="">—</option><option value="main">Ana demo</option><option value="variation">Varyasyon</option></select></Field>
      </div>
    </ConfirmDialog>
  )
}

export function TemplatesPage() {
  const [all, setAll] = useState(false)
  const q = useTemplates(all)
  const [editing, setEditing] = useState<{ t: Template | null; form: TForm } | null>(null)
  const [toOff, setToOff] = useState<Template | null>(null)
  const off = useAction((id: string) => deactivateTemplate(id), [['templates']], { onSuccess: () => setToOff(null) })

  const grouped = new Map<string, Template[]>()
  q.data?.forEach((t) => grouped.set(t.sectorName ?? '—', [...(grouped.get(t.sectorName ?? '—') ?? []), t]))

  return (
    <div>
      <PageHeader title="Tasarımlar" subtitle="Sektörlere göre hazır web sitesi tasarımları (demo katalog)"
        actions={<>
          <label className="flex items-center gap-2"><input type="checkbox" checked={all} onChange={(e) => setAll(e.target.checked)} /> Pasifleri göster</label>
          <button type="button" className="btn btn-primary" onClick={() => setEditing({ t: null, form: emptyForm() })}>Yeni tasarım</button>
        </>} />
      <Notice tone="accent">Başlangıç katalogu <code>web_altyapı</code> klasöründeki 17 demodan oluşturuldu (demo işaretli). Demo URL'leri boştur; yayınladığınız gerçek adresleri girin. Sistem olmayan bir demo bağlantısı uydurmaz.</Notice>
      {q.isLoading && <Spinner />}
      {q.isError && <ErrorState error={q.error} onRetry={() => q.refetch()} />}
      <div className="mt-4 space-y-4">
        {[...grouped.entries()].map(([sector, list]) => (
          <Card key={sector} title={sector}>
            <ul className="divide-y divide-line">
              {list.map((t) => (
                <li key={t.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
                  <div>
                    <p className="font-medium">{t.name} {t.variant === 'main' && <Badge tone="accent">Ana demo</Badge>} {t.isSeed && <Badge tone="neutral">Demo/seed</Badge>} {!t.isActive && <Badge tone="warn">Pasif</Badge>}</p>
                    <p className="text-xs text-muted">{t.description} {t.sourcePath && <>· <code>{t.sourcePath}</code></>}</p>
                    <p className="text-xs">{t.demoUrl ? <a className="text-accent underline" href={t.demoUrl} target="_blank" rel="noreferrer noopener">{t.demoUrl}</a> : <span className="text-muted">Demo URL yok</span>}</p>
                  </div>
                  <div className="flex gap-2">
                    <button type="button" className="btn" onClick={() => setEditing({ t, form: { name: t.name, sectorId: t.sectorId, description: t.description ?? '', demoUrl: t.demoUrl ?? '', portfolioUrl: t.portfolioUrl ?? '', previewImageUrl: t.previewImageUrl ?? '', features: t.features.join(', '), variant: t.variant ?? '' } })}>Düzenle</button>
                    {t.isActive && <button type="button" className="btn btn-danger" onClick={() => setToOff(t)}>Pasife al</button>}
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        ))}
        {q.data?.length === 0 && <EmptyState title="Tasarım yok" />}
      </div>
      {editing && <TemplateDialog initial={editing.form} editing={editing.t} onClose={() => setEditing(null)} />}
      <ConfirmDialog open={!!toOff} danger title="Tasarımı pasife al" confirmLabel="Pasife al" busy={off.isPending} onConfirm={() => toOff && off.mutate(toOff.id)} onCancel={() => setToOff(null)}>
        <p><strong>{toOff?.name}</strong> yeni eşleştirmelerde kullanılmaz. Geçmiş kayıtlar korunur.</p>
      </ConfirmDialog>
    </div>
  )
}
