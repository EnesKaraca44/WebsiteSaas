import { zodResolver } from '@hookform/resolvers/zod'
import { useQueryClient } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { z } from 'zod'
import { errorText } from '../api/client'
import {
  campaignAction, createCampaign, qk, useAction, useBusinesses, useCampaign, useCampaigns,
  useCities, useProgress, useSectors, useSystemInfo,
} from '../api/hooks'
import type { AnalysisProfile, JobCounts } from '../api/types'
import {
  Card, CampaignStatusBadge, ConfirmDialog, EmptyState, ErrorState, Field, JobStatusBadge, MockBadge, Notice,
  PageHeader, Pagination, ScoreBadge, Spinner, WebsiteStatusBadge, fmtDate, profileLabel,
} from '../components/ui'

export function CampaignList() {
  const q = useCampaigns()
  return (
    <div>
      <PageHeader title="Kampanyalar" subtitle="Şehir × sektör kombinasyonları ayrı arama görevleri olarak çalışır"
        actions={<Link className="btn btn-primary" to="/kampanyalar/yeni">Yeni kampanya</Link>} />
      {q.isLoading && <Spinner />}
      {q.isError && <ErrorState error={q.error} onRetry={() => q.refetch()} />}
      {q.data?.length === 0 && <EmptyState title="Henüz kampanya yok" hint="İlk kampanyanızı oluşturun." />}
      {q.data && q.data.length > 0 && (
        <div className="table-wrap rounded-xl border border-line bg-surface">
          <table className="grid">
            <thead><tr><th>Ad</th><th>Durum</th><th>Şehirler</th><th>Sektörler</th><th>Analiz</th><th>Oluşturulma</th></tr></thead>
            <tbody>
              {q.data.map((c) => (
                <tr key={c.id}>
                  <td><Link className="font-medium text-accent underline" to={`/kampanyalar/${c.id}`}>{c.name}</Link></td>
                  <td><CampaignStatusBadge status={c.status} /></td>
                  <td>{c.cities.map((x) => x.name).join(', ')}</td>
                  <td>{c.sectors.map((x) => x.name).join(', ')}</td>
                  <td>{profileLabel[c.analysisProfile]}</td>
                  <td>{fmtDate(c.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

const schema = z.object({
  name: z.string().trim().min(1, 'Kampanya adı zorunlu.').max(150, 'En fazla 150 karakter.'),
  cityIds: z.array(z.string()).min(1, 'En az bir şehir seçin.'),
  sectorIds: z.array(z.string()).min(1, 'En az bir sektör seçin.'),
  analysisProfile: z.enum(['Basic', 'Standard', 'Deep']),
  maxResults: z.string().refine((v) => v === '' || (/^\d+$/.test(v) && +v >= 1 && +v <= 500), 'Sonuç limiti 1 ile 500 arasında olmalı.'),
  note: z.string().max(1000, 'En fazla 1000 karakter.'),
})
type FormValues = z.infer<typeof schema>

function CheckList({ items, value, onChange, legend, error }: {
  items: { id: string; name: string }[]; value: string[]; onChange: (v: string[]) => void; legend: string; error?: string
}) {
  return (
    <fieldset>
      <legend className="mb-1 text-sm font-medium">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {items.map((it) => {
          const checked = value.includes(it.id)
          return (
            <label key={it.id} className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-1.5 ${checked ? 'border-accent bg-accent-soft' : 'border-line'}`}>
              <input type="checkbox" checked={checked} onChange={() => onChange(checked ? value.filter((x) => x !== it.id) : [...value, it.id])} />
              {it.name}
            </label>
          )
        })}
      </div>
      {error && <p role="alert" className="mt-1 text-xs text-bad"><span aria-hidden="true">⚠</span> {error}</p>}
    </fieldset>
  )
}

export function CampaignWizard() {
  const nav = useNavigate()
  const cities = useCities()
  const sectors = useSectors()
  const info = useSystemInfo()
  const [serverError, setServerError] = useState<string | null>(null)
  const { register, control, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', cityIds: [], sectorIds: [], analysisProfile: 'Basic', maxResults: '', note: '' },
  })
  const [cityIds, sectorIds] = [watch('cityIds'), watch('sectorIds')]
  const combos = cityIds.length * sectorIds.length

  const onSubmit = handleSubmit(async (v) => {
    setServerError(null)
    try {
      const c = await createCampaign({
        name: v.name.trim(), cityIds: v.cityIds, sectorIds: v.sectorIds, analysisProfile: v.analysisProfile as AnalysisProfile,
        maxResultsPerCombination: v.maxResults ? Number(v.maxResults) : null, note: v.note || null,
      })
      nav(`/kampanyalar/${c.id}`)
    } catch (e) {
      setServerError(errorText(e))
    }
  })

  if (cities.isLoading || sectors.isLoading) return <Spinner />
  if (cities.isError || sectors.isError) return <ErrorState error={cities.error ?? sectors.error} />

  return (
    <div>
      <PageHeader title="Yeni kampanya" subtitle="Kaydedilince dış kaynağa istek atılmaz; araştırmayı siz başlatırsınız." />
      <form onSubmit={onSubmit} noValidate className="max-w-3xl space-y-5">
        {serverError && <Notice tone="bad">{serverError}</Notice>}
        <Card title="1 · Kapsam" className="space-y-4">
          <Field label="Kampanya adı" htmlFor="name" error={errors.name?.message}>
            <input id="name" className="input" {...register('name')} />
          </Field>
          <Controller control={control} name="cityIds" render={({ field }) => (
            <CheckList legend="Şehirler" items={(cities.data ?? []).filter((c) => c.isActive)} value={field.value} onChange={field.onChange} error={errors.cityIds?.message} />
          )} />
          <Controller control={control} name="sectorIds" render={({ field }) => (
            <CheckList legend="Sektörler" items={(sectors.data ?? []).filter((s) => s.isActive)} value={field.value} onChange={field.onChange} error={errors.sectorIds?.message} />
          )} />
        </Card>
        <Card title="2 · Analiz ve limit" className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Analiz profili" htmlFor="profile" hint="Temel: erişim ve sayfa sinyalleri · Standart: + mobil kontrol · Derin: + sınırlı sayfa incelemesi">
              <select id="profile" className="input" {...register('analysisProfile')}>
                <option value="Basic">Temel</option><option value="Standard">Standart</option><option value="Deep">Derin</option>
              </select>
            </Field>
            <Field label="Sonuç limiti (kombinasyon başına, opsiyonel)" htmlFor="max" error={errors.maxResults?.message}>
              <input id="max" inputMode="numeric" className="input" placeholder="Sınırsız" {...register('maxResults')} />
            </Field>
          </div>
          <Field label="Kampanya notu" htmlFor="note" error={errors.note?.message}>
            <textarea id="note" rows={2} className="input" {...register('note')} />
          </Field>
        </Card>
        <Card title="3 · Özet">
          <p><strong>{combos}</strong> arama görevi oluşacak ({cityIds.length} şehir × {sectorIds.length} sektör).</p>
          <p className="mt-1 text-muted">
            Kaynak: <strong>{info.data?.discoveryProvider ?? '…'}</strong>
            {info.data?.discoveryIsMock && <> <MockBadge /></>}. Tahmini API maliyeti gösterilmiyor: gerçek fiyatlandırma bilgisi tanımlı değil.
            Aylık kullanım: {info.data ? `${info.data.usage.used} / ${info.data.usage.limit} istek` : '…'}.
          </p>
        </Card>
        <div className="flex gap-2">
          <button type="submit" className="btn btn-primary" disabled={isSubmitting}>{isSubmitting ? 'Kaydediliyor…' : 'Taslak olarak kaydet'}</button>
          <Link to="/kampanyalar" className="btn">Vazgeç</Link>
        </div>
      </form>
    </div>
  )
}

function Counts({ label, c }: { label: string; c: JobCounts }) {
  return (
    <div className="rounded-lg border border-line p-3">
      <p className="font-medium">{label}</p>
      <p className="mt-1 text-xs text-muted">
        Toplam {c.total} · Bitti {c.completed} · Çalışıyor {c.running} · Bekliyor {c.pending} · Yeniden {c.retryScheduled} · Başarısız {c.failed} · İptal {c.cancelled}
      </p>
    </div>
  )
}

export function CampaignDetail() {
  const { id = '' } = useParams()
  const campaign = useCampaign(id)
  const progress = useProgress(id)
  const [page, setPage] = useState(1)
  const results = useBusinesses({ campaignId: id, page, pageSize: 15, sort: '-score' })
  const [confirm, setConfirm] = useState<'start' | 'cancel' | null>(null)
  const [actionError, setActionError] = useState<string | null>(null)
  const qc = useQueryClient()

  // İlerleme yoklanırken durum/sayılar değişirse kampanya başlığı ve sonuç listesi de yenilenir.
  const pStatus = progress.data?.status
  const pFound = progress.data?.businessesFound
  const pPercent = progress.data?.percent
  useEffect(() => {
    if (!pStatus) return
    qc.invalidateQueries({ queryKey: qk.campaign(id) })
    qc.invalidateQueries({ queryKey: ['businesses'] })
  }, [pStatus, pFound, pPercent, id, qc])

  const act = useAction((a: 'start' | 'pause' | 'resume' | 'cancel') => campaignAction(id, a), [qk.campaign(id), qk.progress(id), qk.campaigns], {
    onSuccess: () => setConfirm(null),
    onError: (e) => { setActionError(errorText(e)); setConfirm(null) },
  })

  if (campaign.isLoading) return <Spinner />
  if (campaign.isError) return <ErrorState error={campaign.error} />
  const c = campaign.data!
  const p = progress.data

  return (
    <div>
      <PageHeader
        title={c.name}
        subtitle={<span className="flex flex-wrap items-center gap-2"><CampaignStatusBadge status={c.status} /> Analiz: {profileLabel[c.analysisProfile]} · Kaynak: {c.provider}</span>}
        actions={<>
          {c.status === 'Draft' && <button type="button" className="btn btn-primary" onClick={() => setConfirm('start')}>Araştırmayı başlat</button>}
          {c.status === 'Running' && <button type="button" className="btn" onClick={() => act.mutate('pause')}>Durdur</button>}
          {c.status === 'Paused' && <button type="button" className="btn btn-primary" onClick={() => act.mutate('resume')}>Devam ettir</button>}
          {['Draft', 'Running', 'Paused'].includes(c.status) && <button type="button" className="btn btn-danger" onClick={() => setConfirm('cancel')}>İptal et</button>}
        </>}
      />
      {actionError && <div className="mb-3"><Notice tone="bad">{actionError}</Notice></div>}

      <div className="grid gap-4 lg:grid-cols-3">
        <Card title="Kapsam" className="lg:col-span-1">
          <p><strong>Şehirler:</strong> {c.cities.map((x) => x.name).join(', ')}</p>
          <p className="mt-1"><strong>Sektörler:</strong> {c.sectors.map((x) => x.name).join(', ')}</p>
          <p className="mt-1"><strong>Limit:</strong> {c.maxResultsPerCombination ?? 'Sınırsız'}</p>
          {c.note && <p className="mt-1 text-muted">{c.note}</p>}
          <p className="mt-2 text-xs text-muted">Başlangıç: {fmtDate(c.startedAt)} · Bitiş: {fmtDate(c.completedAt)}</p>
        </Card>
        <Card title="İlerleme" className="lg:col-span-2">
          {!p ? <Spinner /> : (
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs text-muted"><span>Genel ilerleme</span><span>%{p.percent}</span></div>
                <div role="progressbar" aria-valuenow={p.percent} aria-valuemin={0} aria-valuemax={100} aria-label="Kampanya ilerlemesi" className="mt-1 h-2 overflow-hidden rounded-full bg-bg">
                  <div className="h-full bg-accent transition-all" style={{ width: `${p.percent}%` }} />
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <Counts label="Keşif görevleri" c={p.discovery} />
                <Counts label="Web sitesi analizleri" c={p.analysis} />
              </div>
              <p>Bulunan işletme: <strong>{p.businessesFound}</strong> · Temizlenen mükerrer: <strong>{p.duplicatesSkipped}</strong></p>
              {c.status === 'Draft' && <p className="text-muted">Taslak: henüz dış kaynağa istek atılmadı.</p>}
            </div>
          )}
        </Card>
      </div>

      {p && p.issues.length > 0 && (
        <Card title="Hata ve uyarılar" className="mt-4">
          <ul className="space-y-2">
            {p.issues.map((i) => (
              <li key={i.jobId} className="flex flex-wrap items-center gap-2">
                <JobStatusBadge status={i.status} /> <span className="text-muted">{i.type === 'discovery' ? 'Keşif' : 'Analiz'}</span>
                <code>{i.code}</code> <span>{i.message}</span>
              </li>
            ))}
          </ul>
        </Card>
      )}

      <Card title="Sonuçlar" className="mt-4">
        {results.isLoading && <Spinner />}
        {results.isError && <ErrorState error={results.error} />}
        {results.data?.items.length === 0 && <EmptyState title="Henüz sonuç yok" hint="Araştırma başladıktan sonra işletmeler burada görünür. Boş sonuç, o şehirde işletme olmadığı anlamına gelmez." />}
        {results.data && results.data.items.length > 0 && (
          <>
            <div className="table-wrap">
              <table className="grid">
                <thead><tr><th>İşletme</th><th>Şehir</th><th>Sektör</th><th>Web sitesi</th><th>Puan</th></tr></thead>
                <tbody>
                  {results.data.items.map((b) => (
                    <tr key={b.id}>
                      <td><Link className="text-accent underline" to={`/isletmeler/${b.id}`}>{b.name}</Link> {b.isMock && <MockBadge />}</td>
                      <td>{b.cityName}</td><td>{b.sectorName}</td><td><WebsiteStatusBadge status={b.websiteStatus} /></td><td><ScoreBadge score={b.score} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Pagination page={page} totalPages={results.data.totalPages} totalCount={results.data.totalCount} onPage={setPage} />
          </>
        )}
      </Card>

      <ConfirmDialog open={confirm === 'start'} title="Araştırmayı başlat" confirmLabel="Başlat" busy={act.isPending}
        onConfirm={() => act.mutate('start')} onCancel={() => setConfirm(null)}>
        <p>Seçilen şehir ve sektörler için <strong>{c.cities.length * c.sectors.length}</strong> keşif görevi oluşturulacak ve <strong>{c.provider}</strong> kaynağına istek atılacak.</p>
      </ConfirmDialog>
      <ConfirmDialog open={confirm === 'cancel'} danger title="Kampanyayı iptal et" confirmLabel="İptal et" busy={act.isPending}
        onConfirm={() => act.mutate('cancel')} onCancel={() => setConfirm(null)}>
        <p>Bekleyen tüm görevler iptal edilir. Bu işlem geri alınamaz; toplanan kayıtlar korunur.</p>
      </ConfirmDialog>
    </div>
  )
}
