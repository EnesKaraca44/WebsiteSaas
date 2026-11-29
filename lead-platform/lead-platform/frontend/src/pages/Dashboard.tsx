import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useDashboard } from '../api/hooks'
import type { CountItem } from '../api/types'
import { CampaignStatusBadge, Card, EmptyState, ErrorState, PageHeader, Spinner, websiteStatusMeta } from '../components/ui'
import type { WebsiteStatus } from '../api/types'

const COLORS = ['#2563eb', '#0f766e', '#b45309', '#7c3aed', '#be123c', '#475569']

function Kpi({ label, value, hint }: { label: string; value: number; hint?: string }) {
  return (
    <div className="rounded-xl border border-line bg-surface p-4" data-testid="kpi">
      <p className="text-muted">{label}</p>
      <p className="mt-1 text-2xl font-semibold tabular-nums">{value}</p>
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </div>
  )
}

function BarBlock({ title, data }: { title: string; data: CountItem[] }) {
  return (
    <Card title={title}>
      {data.length === 0 || data.every((d) => d.count === 0) ? (
        <p className="text-muted">Henüz veri yok.</p>
      ) : (
        <>
          <div className="h-52" role="img" aria-label={`${title}: ${data.map((d) => `${d.label} ${d.count}`).join(', ')}`}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} margin={{ left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="label" tick={{ fontSize: 11 }} interval={0} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="count" fill="#2563eb" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <table className="sr-only"><caption>{title}</caption><tbody>{data.map((d) => <tr key={d.label}><td>{d.label}</td><td>{d.count}</td></tr>)}</tbody></table>
        </>
      )}
    </Card>
  )
}

export function Dashboard() {
  const [includeMock, setIncludeMock] = useState(true)
  const { summary, dist, perf } = useDashboard(includeMock)

  const statusData = (dist.data?.byWebsiteStatus ?? []).map((d) => ({
    ...d, label: websiteStatusMeta[d.label as WebsiteStatus]?.label ?? d.label,
  }))

  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle="Üç pilot şehirde keşif, doğrulama ve fırsat özeti"
        actions={
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={includeMock} onChange={(e) => setIncludeMock(e.target.checked)} />
            Mock (örnek) verileri dahil et
          </label>
        }
      />

      {summary.isLoading && <Spinner />}
      {summary.isError && <ErrorState error={summary.error} onRetry={() => summary.refetch()} />}
      {summary.data && (
        <>
          {includeMock && summary.data.mockBusinesses > 0 && (
            <p className="mb-3 text-xs text-muted">⚑ Sayılara {summary.data.mockBusinesses} mock kayıt dahildir.</p>
          )}
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-6">
            <Kpi label="Toplam keşfedilen işletme" value={summary.data.totalBusinesses} />
            <Kpi label="Analizi tamamlanan" value={summary.data.analyzed} />
            <Kpi label="Web sitesi yok (doğrulandı)" value={summary.data.noWebsiteVerified} hint="Yalnızca kanıtlı sonuçlar" />
            <Kpi label="İyileştirme fırsatı" value={summary.data.improvementOpportunities} />
            <Kpi label="İnceleme bekleyen mesaj" value={summary.data.pendingReviewDrafts} />
            <Kpi label="Engellenen iletişim" value={summary.data.blockedOutreach} />
          </div>
          <div className="mt-3 flex flex-wrap gap-4 text-xs text-muted">
            <span>Yalnızca sosyal medya profili: <strong>{summary.data.socialOnly}</strong></span>
            <span>İnceleme gereken: <strong>{summary.data.needsReview}</strong></span>
            <span>Mükerrer incelemesi: <strong>{summary.data.pendingDuplicateReviews}</strong></span>
          </div>
        </>
      )}

      {dist.isError && <div className="mt-4"><ErrorState error={dist.error} /></div>}
      {dist.data && (
        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          <BarBlock title="Şehir bazlı işletme dağılımı" data={dist.data.byCity} />
          <BarBlock title="Sektör bazlı işletme dağılımı" data={dist.data.bySector} />
          <Card title="Web sitesi durumları">
            {statusData.length === 0 ? <p className="text-muted">Henüz veri yok.</p> : (
              <div className="flex flex-wrap items-center gap-4">
                <div className="h-48 w-48" role="img" aria-label={`Web sitesi durumları: ${statusData.map((d) => `${d.label} ${d.count}`).join(', ')}`}>
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={statusData} dataKey="count" nameKey="label" innerRadius={40} outerRadius={80}>
                        {statusData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <ul className="space-y-1">
                  {statusData.map((d, i) => (
                    <li key={d.label} className="flex items-center gap-2">
                      <span aria-hidden="true" className="inline-block h-3 w-3 rounded-sm" style={{ background: COLORS[i % COLORS.length] }} />
                      {d.label}: <strong>{d.count}</strong>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Card>
          <BarBlock title="Lead score dağılımı" data={dist.data.scoreBuckets} />
        </div>
      )}

      <Card title="Kampanya ilerlemesi" className="mt-4">
        {perf.isLoading && <Spinner />}
        {perf.data && perf.data.length === 0 && (
          <EmptyState title="Henüz kampanya yok" hint="Şehir ve sektör seçerek ilk kampanyanızı oluşturun."
            action={<Link className="btn btn-primary" to="/kampanyalar/yeni">Kampanya oluştur</Link>} />
        )}
        {perf.data && perf.data.length > 0 && (
          <div className="table-wrap">
            <table className="grid">
              <thead><tr><th>Kampanya</th><th>Durum</th><th>İşletme</th><th>Analiz edilen</th><th>Site yok (doğr.)</th><th>Ort. puan</th></tr></thead>
              <tbody>
                {perf.data.map((c) => (
                  <tr key={c.id}>
                    <td><Link className="text-accent underline" to={`/kampanyalar/${c.id}`}>{c.name}</Link></td>
                    <td><CampaignStatusBadge status={c.status} /></td>
                    <td>{c.businesses}</td><td>{c.analyzed}</td><td>{c.noWebsiteVerified}</td><td>{c.avgScore}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  )
}
