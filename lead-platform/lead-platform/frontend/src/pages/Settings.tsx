import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { errorText } from '../api/client'
import {
  addCity, addSector, resolveDuplicate, retryJob, saveBrand, useAction, useAudit, useBrand, useCities, useDuplicates,
  useFailedJobs, useSectors, useSuppression, useSystemInfo,
} from '../api/hooks'
import type { Brand, ScoringWeights } from '../api/types'
import { Badge, Card, EmptyState, ErrorState, Field, JobStatusBadge, Notice, PageHeader, Pagination, Spinner, channelLabel, fmtDate } from '../components/ui'

const WEIGHT_LABELS: Record<keyof ScoringWeights, string> = {
  websiteNotFoundVerified: 'Web sitesi yok (doğrulandı)', websiteImprovement: 'Siteli ama iyileştirme sinyali', businessActive: 'İşletme aktif',
  publicContact: 'Kamuya açık iletişim kanalı', templateAvailable: 'Sektörel tasarım mevcut', dataVerified: 'Bilgiler doğrulanmış',
  socialOnly: 'Yalnızca sosyal profil (doğrulanmadı)', duplicateConflict: 'Mükerrer/çelişkili kayıt',
}

function BrandForm({ brand }: { brand: Brand }) {
  const [f, setF] = useState({
    brandName: brand.brandName, intro: brand.intro, services: brand.services.join('\n'), tone: brand.tone, signature: brand.signature,
    portfolioUrl: brand.portfolioUrl ?? '', banned: brand.bannedPhrases.join('\n'),
  })
  const [w, setW] = useState<ScoringWeights>(brand.scoringWeights)
  const [msg, setMsg] = useState<{ tone: 'ok' | 'bad'; text: string } | null>(null)
  useEffect(() => setW(brand.scoringWeights), [brand])
  const lines = (s: string) => s.split('\n').map((x) => x.trim()).filter(Boolean)
  const save = useAction(() => saveBrand({
    brandName: f.brandName, intro: f.intro, services: lines(f.services), tone: f.tone, signature: f.signature,
    portfolioUrl: f.portfolioUrl || null, bannedPhrases: lines(f.banned), scoringWeights: w,
  }), [['brand']], { onSuccess: () => setMsg({ tone: 'ok', text: 'Ayarlar kaydedildi.' }), onError: (e) => setMsg({ tone: 'bad', text: errorText(e) }) })

  return (
    <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); save.mutate() }}>
      {msg && <Notice tone={msg.tone}>{msg.text}</Notice>}
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Marka adı" htmlFor="b-name"><input id="b-name" className="input" value={f.brandName} onChange={(e) => setF({ ...f, brandName: e.target.value })} /></Field>
        <Field label="Ton" htmlFor="b-tone">
          <select id="b-tone" className="input" value={f.tone} onChange={(e) => setF({ ...f, tone: e.target.value })}><option value="kurumsal">Kurumsal</option><option value="samimi">Samimi</option><option value="teknik">Teknik</option></select>
        </Field>
        <Field label="Kısa tanıtım" htmlFor="b-intro"><textarea id="b-intro" rows={2} className="input" value={f.intro} onChange={(e) => setF({ ...f, intro: e.target.value })} /></Field>
        <Field label="Hizmetler (satır başına bir)" htmlFor="b-serv"><textarea id="b-serv" rows={2} className="input" value={f.services} onChange={(e) => setF({ ...f, services: e.target.value })} /></Field>
        <Field label="İletişim imzası" htmlFor="b-sig"><textarea id="b-sig" rows={2} className="input" value={f.signature} onChange={(e) => setF({ ...f, signature: e.target.value })} /></Field>
        <Field label="Gerçek portföy bağlantısı" htmlFor="b-port"><input id="b-port" className="input" value={f.portfolioUrl} onChange={(e) => setF({ ...f, portfolioUrl: e.target.value })} /></Field>
        <Field label="Yasaklı ifadeler (satır başına bir)" htmlFor="b-ban" hint="Varsayılan yasaklılara ek olarak uygulanır."><textarea id="b-ban" rows={3} className="input" value={f.banned} onChange={(e) => setF({ ...f, banned: e.target.value })} /></Field>
      </div>
      <fieldset>
        <legend className="mb-2 font-medium">Lead puanlama ağırlıkları</legend>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {(Object.keys(WEIGHT_LABELS) as (keyof ScoringWeights)[]).map((k) => (
            <label key={k} className="text-sm">{WEIGHT_LABELS[k]}
              <input type="number" className="input mt-1" value={w[k]} onChange={(e) => setW({ ...w, [k]: Number(e.target.value) })} />
            </label>
          ))}
        </div>
        <p className="mt-2 text-xs text-muted">Puan iletişim izninin yerine geçmez; yüksek puan gönderim yetkisi vermez.</p>
      </fieldset>
      <button type="submit" className="btn btn-primary" disabled={save.isPending}>Kaydet</button>
    </form>
  )
}

export function SettingsPage() {
  const info = useSystemInfo()
  const brand = useBrand()
  const cities = useCities()
  const sectors = useSectors()
  const supp = useSuppression()
  const dups = useDuplicates()
  const failed = useFailedJobs()
  const [auditPage, setAuditPage] = useState(1)
  const audit = useAudit(auditPage)
  const [city, setCity] = useState('')
  const [sector, setSector] = useState({ name: '', kw: '' })
  const [err, setErr] = useState<string | null>(null)
  const onErr = (e: Error) => setErr(errorText(e))
  const addCityM = useAction(() => addCity(city.trim()), [['cities']], { onSuccess: () => { setCity(''); setErr(null) }, onError: onErr })
  const addSectorM = useAction(() => addSector(sector.name.trim(), sector.kw.split(',').map((x) => x.trim()).filter(Boolean)), [['sectors']], { onSuccess: () => { setSector({ name: '', kw: '' }); setErr(null) }, onError: onErr })
  const dupM = useAction((v: { id: string; merge: boolean }) => resolveDuplicate(v.id, v.merge), [['duplicates'], ['businesses'], ['dash-summary']], { onError: onErr })
  const retryM = useAction((v: { type: string; id: string }) => retryJob(v.type, v.id), [['failedJobs']], { onError: onErr })

  return (
    <div className="space-y-5">
      <PageHeader title="Ayarlar" subtitle="Sistem durumu, marka, katalog, uyumluluk ve denetim" />
      {err && <Notice tone="bad">{err}</Notice>}

      <Card title="Sistem durumu">
        {info.isLoading && <Spinner />}
        {info.data && (
          <dl className="grid gap-x-6 gap-y-1 sm:grid-cols-2">
            <dt className="text-muted">Keşif sağlayıcısı</dt><dd>{info.data.discoveryProvider} {info.data.discoveryIsMock && <Badge tone="warn" icon="⚑">mock</Badge>}</dd>
            <dt className="text-muted">Web analiz motoru</dt><dd>{info.data.analyzerProvider}</dd>
            <dt className="text-muted">AI sağlayıcısı</dt><dd>{info.data.aiProvider}</dd>
            <dt className="text-muted">Mesaj gönderimi</dt><dd>{info.data.outreachSendingEnabled ? <Badge tone="warn" icon="!">Açık</Badge> : <Badge tone="ok" icon="✓">Kapalı</Badge>}</dd>
            <dt className="text-muted">Aylık API kullanımı ({info.data.usage.month})</dt><dd>{info.data.usage.used} / {info.data.usage.limit} istek</dd>
          </dl>
        )}
      </Card>

      <Card title="Marka ve puanlama">
        {brand.isLoading && <Spinner />}
        {brand.isError && <ErrorState error={brand.error} />}
        {brand.data && <BrandForm brand={brand.data} />}
      </Card>

      <Card title="Şehirler ve sektörler">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <h3 className="mb-1 font-medium">Şehirler</h3>
            <ul className="mb-2 flex flex-wrap gap-1">{cities.data?.map((c) => <li key={c.id}><Badge tone={c.isActive ? 'accent' : 'neutral'}>{c.name}</Badge></li>)}</ul>
            <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); if (city.trim()) addCityM.mutate() }}>
              <input aria-label="Yeni şehir" className="input" placeholder="Yeni şehir" value={city} onChange={(e) => setCity(e.target.value)} />
              <button type="submit" className="btn" disabled={!city.trim()}>Ekle</button>
            </form>
          </div>
          <div>
            <h3 className="mb-1 font-medium">Sektörler</h3>
            <ul className="mb-2 flex flex-wrap gap-1">{sectors.data?.map((s) => <li key={s.id}><Badge tone={s.isActive ? 'accent' : 'neutral'}>{s.name}</Badge></li>)}</ul>
            <form className="grid gap-2" onSubmit={(e) => { e.preventDefault(); if (sector.name.trim()) addSectorM.mutate() }}>
              <input aria-label="Yeni sektör" className="input" placeholder="Yeni sektör" value={sector.name} onChange={(e) => setSector({ ...sector, name: e.target.value })} />
              <input aria-label="Arama terimleri" className="input" placeholder="Arama terimleri (virgülle)" value={sector.kw} onChange={(e) => setSector({ ...sector, kw: e.target.value })} />
              <button type="submit" className="btn" disabled={!sector.name.trim()}>Sektör ekle</button>
            </form>
          </div>
        </div>
      </Card>

      <Card title={`Mükerrer incelemesi (${dups.data?.length ?? 0})`}>
        {dups.data?.length === 0 && <p className="text-muted">Bekleyen aday yok.</p>}
        <ul className="space-y-2">
          {dups.data?.map((d) => (
            <li key={d.id} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line p-2">
              <span>{d.otherName} <span className="text-xs text-muted">({d.reason}, benzerlik {Math.round(d.similarity * 100)}%)</span></span>
              <span className="flex gap-2">
                <button type="button" className="btn" onClick={() => dupM.mutate({ id: d.id, merge: false })}>Farklı işletmeler</button>
                <button type="button" className="btn" onClick={() => dupM.mutate({ id: d.id, merge: true })}>Aynı işletme (yeniyi gizle)</button>
              </span>
            </li>
          ))}
        </ul>
      </Card>

      <Card title={`İletişim istemeyenler listesi (${supp.data?.length ?? 0})`}>
        {supp.data?.length === 0 ? <p className="text-muted">Kayıt yok.</p> : (
          <div className="table-wrap"><table className="grid"><thead><tr><th>İşletme</th><th>Kanal</th><th>Neden</th><th>Ekleyen</th><th>Tarih</th></tr></thead>
            <tbody>{supp.data?.map((s) => <tr key={s.id}><td><Link className="text-accent underline" to={`/isletmeler/${s.businessId}`}>{s.businessName}</Link></td><td>{s.channel ? channelLabel[s.channel] : 'Tümü'}</td><td>{s.reason}</td><td>{s.createdBy}</td><td>{fmtDate(s.createdAt)}</td></tr>)}</tbody></table></div>
        )}
        <p className="mt-2 text-xs text-muted">Opt-out kayıtları bu panelden silinemez.</p>
      </Card>

      <Card title={`Başarısız / yeniden denenecek işler (${failed.data?.length ?? 0})`}>
        {failed.data?.length === 0 ? <p className="text-muted">Başarısız iş yok.</p> : (
          <ul className="space-y-2">{failed.data?.map((j) => (
            <li key={j.id} className="flex flex-wrap items-center gap-2">
              <JobStatusBadge status={j.status} /> {j.type === 'discovery' ? 'Keşif' : 'Analiz'} <code>{j.errorCode}</code> <span className="text-muted">{j.errorMessage}</span>
              {j.status === 'Failed' && <button type="button" className="btn" onClick={() => retryM.mutate({ type: j.type, id: j.id })}>Yeniden dene</button>}
            </li>
          ))}</ul>
        )}
      </Card>

      <Card title="Denetim kaydı">
        {audit.isLoading && <Spinner />}
        {audit.data?.items.length === 0 && <EmptyState title="Kayıt yok" />}
        {audit.data && audit.data.items.length > 0 && (
          <>
            <div className="table-wrap"><table className="grid"><thead><tr><th>Zaman</th><th>Kullanıcı</th><th>İşlem</th><th>Varlık</th><th>Sonuç</th></tr></thead>
              <tbody>{audit.data.items.map((a) => <tr key={a.id}><td>{fmtDate(a.createdAt)}</td><td>{a.userId ?? 'sistem'}</td><td><code>{a.action}</code></td><td>{a.entityType}</td><td>{a.result}</td></tr>)}</tbody></table></div>
            <Pagination page={audit.data.page} totalPages={Math.ceil(audit.data.totalCount / audit.data.pageSize)} totalCount={audit.data.totalCount} onPage={setAuditPage} />
          </>
        )}
      </Card>
    </div>
  )
}
