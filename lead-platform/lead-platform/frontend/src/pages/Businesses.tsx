import { Link, useSearchParams } from 'react-router-dom'
import { useBusinesses, useCampaigns, useCities, useSectors } from '../api/hooks'
import type { BusinessFilters, ReviewStatus, WebsiteStatus } from '../api/types'
import {
  EmptyState, ErrorState, MockBadge, PageHeader, Pagination, ScoreBadge, Spinner, WebsiteStatusBadge, fmtDate, websiteStatusMeta,
} from '../components/ui'

/** Filtreler URL'de tutulur: paylaşılabilir ve geri tuşuyla uyumlu. */
function readFilters(sp: URLSearchParams): BusinessFilters {
  const num = (k: string) => (sp.get(k) ? Number(sp.get(k)) : undefined)
  return {
    cityId: sp.get('cityId') ?? undefined, sectorId: sp.get('sectorId') ?? undefined,
    websiteStatus: (sp.get('websiteStatus') as WebsiteStatus) ?? undefined, reviewStatus: (sp.get('reviewStatus') as ReviewStatus) ?? undefined,
    campaignId: sp.get('campaignId') ?? undefined, contactAvailability: sp.get('contactAvailability') ?? undefined,
    dataSource: sp.get('dataSource') ?? undefined, search: sp.get('search') ?? undefined,
    scoreMin: num('scoreMin'), scoreMax: num('scoreMax'), page: num('page') ?? 1, pageSize: 25, sort: sp.get('sort') ?? '-createdAt',
  }
}

export function BusinessList() {
  const [sp, setSp] = useSearchParams()
  const filters = readFilters(sp)
  const cities = useCities()
  const sectors = useSectors()
  const campaigns = useCampaigns()
  const q = useBusinesses(filters)

  const set = (key: string, value: string) => {
    const next = new URLSearchParams(sp)
    if (value) next.set(key, value)
    else next.delete(key)
    if (key !== 'page') next.delete('page')
    setSp(next, { replace: true })
  }
  const hasFilter = [...sp.keys()].some((k) => !['page', 'sort'].includes(k))

  return (
    <div>
      <PageHeader title="İşletmeler" subtitle="Keşfedilen işletmeler, web sitesi durumu ve puanları" />

      <form role="search" aria-label="İşletme filtreleri" onSubmit={(e) => e.preventDefault()}
        className="mb-4 grid gap-3 rounded-xl border border-line bg-surface p-4 sm:grid-cols-2 lg:grid-cols-4">
        <label>Şehir
          <select className="input mt-1" value={filters.cityId ?? ''} onChange={(e) => set('cityId', e.target.value)}>
            <option value="">Tümü</option>{cities.data?.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </label>
        <label>Sektör
          <select className="input mt-1" value={filters.sectorId ?? ''} onChange={(e) => set('sectorId', e.target.value)}>
            <option value="">Tümü</option>{sectors.data?.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
        </label>
        <label>Web sitesi durumu
          <select className="input mt-1" value={filters.websiteStatus ?? ''} onChange={(e) => set('websiteStatus', e.target.value)}>
            <option value="">Tümü</option>
            {(Object.keys(websiteStatusMeta) as WebsiteStatus[]).map((s) => <option key={s} value={s}>{websiteStatusMeta[s].label}</option>)}
          </select>
        </label>
        <label>İnceleme durumu
          <select className="input mt-1" value={filters.reviewStatus ?? ''} onChange={(e) => set('reviewStatus', e.target.value)}>
            <option value="">Tümü</option><option value="NeedsReview">İnceleme gerekli</option><option value="Reviewed">İncelendi</option>
          </select>
        </label>
        <label>Kampanya
          <select className="input mt-1" value={filters.campaignId ?? ''} onChange={(e) => set('campaignId', e.target.value)}>
            <option value="">Tümü</option>{campaigns.data?.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </label>
        <label>Minimum puan
          <input type="number" min={0} max={100} className="input mt-1" value={filters.scoreMin ?? ''} onChange={(e) => set('scoreMin', e.target.value)} />
        </label>
        <label>İletişim bilgisi
          <select className="input mt-1" value={filters.contactAvailability ?? ''} onChange={(e) => set('contactAvailability', e.target.value)}>
            <option value="">Tümü</option><option value="available">Var</option><option value="none">Yok</option>
          </select>
        </label>
        <label>Veri kaynağı
          <select className="input mt-1" value={filters.dataSource ?? ''} onChange={(e) => set('dataSource', e.target.value)}>
            <option value="">Gerçek + mock</option><option value="real">Yalnızca gerçek</option><option value="mock">Yalnızca mock</option>
          </select>
        </label>
        <label className="sm:col-span-2">İşletme adı
          <input type="search" className="input mt-1" placeholder="Ara…" value={filters.search ?? ''} onChange={(e) => set('search', e.target.value)} />
        </label>
        <label>Sıralama
          <select className="input mt-1" value={filters.sort} onChange={(e) => set('sort', e.target.value)}>
            <option value="-createdAt">En yeni</option><option value="-score">Puan (yüksek→düşük)</option><option value="score">Puan (düşük→yüksek)</option>
            <option value="name">Ad (A→Z)</option><option value="-lastAnalysis">Son analiz</option>
          </select>
        </label>
        {hasFilter && <div className="flex items-end"><button type="button" className="btn" onClick={() => setSp({}, { replace: true })}>Filtreleri temizle</button></div>}
      </form>

      {q.isLoading && <Spinner />}
      {q.isError && <ErrorState error={q.error} onRetry={() => q.refetch()} />}
      {q.data?.items.length === 0 && (
        <EmptyState title="Sonuç bulunamadı"
          hint="Bu filtrelerle kayıt yok. Boş sonuç, bölgede işletme olmadığı anlamına gelmez; yalnızca bu sorguda sonuç bulunamadı." />
      )}
      {q.data && q.data.items.length > 0 && (
        <>
          <div className="table-wrap rounded-xl border border-line bg-surface">
            <table className="grid">
              <thead><tr>
                <th>İşletme adı</th><th>Şehir</th><th>Sektör</th><th>Web sitesi durumu</th><th>Puan</th>
                <th>İletişim</th><th>Eşleşen tasarım</th><th>Son analiz</th><th>İşlem</th>
              </tr></thead>
              <tbody>
                {q.data.items.map((b) => (
                  <tr key={b.id}>
                    <td>
                      <Link className="font-medium text-accent underline" to={`/isletmeler/${b.id}`}>{b.name}</Link>{' '}
                      {b.isMock && <MockBadge />}
                      {b.conflictFlags > 0 && <span title="Mükerrer/çelişkili kayıt şüphesi" className="ml-1 text-warn">⚠</span>}
                    </td>
                    <td>{b.cityName}</td><td>{b.sectorName}</td>
                    <td>
                      <WebsiteStatusBadge status={b.websiteStatus} />
                      {b.websiteKind === 'SocialOnly' && <div className="mt-1 text-xs text-muted">Yalnızca sosyal profil</div>}
                    </td>
                    <td><ScoreBadge score={b.score} /></td>
                    <td>{b.contactAvailability === 'Available' ? 'Var' : 'Yok'}</td>
                    <td>{b.matchedTemplate ?? <span className="text-muted">Tasarım yok</span>}</td>
                    <td>{fmtDate(b.lastAnalysis)}</td>
                    <td><Link className="btn" to={`/isletmeler/${b.id}`}>Aç</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination page={q.data.page} totalPages={q.data.totalPages} totalCount={q.data.totalCount} onPage={(p) => set('page', String(p))} />
        </>
      )}
    </div>
  )
}
