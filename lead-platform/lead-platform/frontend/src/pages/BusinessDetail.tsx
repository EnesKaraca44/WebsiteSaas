import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { errorText } from '../api/client'
import {
  confirmNoWebsite, createDraft, markReviewed, qk, reanalyze, recordConsent, selectTemplate, suppressBusiness,
  useAction, useBusiness,
} from '../api/hooks'
import type { Analysis, BusinessDetail as Detail, ConsentStatus, ContactChannel, LegalReviewStatus } from '../api/types'
import {
  Badge, Card, ConfirmDialog, ErrorState, Field, MessageStatusBadge, MockBadge, Notice, PageHeader, ScoreBadge, Spinner,
  WebsiteStatusBadge, channelLabel, digitalStateLabel, fmtDate,
} from '../components/ui'

const TABS = [
  ['genel', 'Genel bilgiler'], ['kaynak', 'Kaynak ve doğrulama'], ['analiz', 'Web sitesi analizi'], ['iletisim', 'İletişim bilgileri'],
  ['tasarim', 'Eşleşen tasarım'], ['puan', 'Lead score açıklaması'], ['taslaklar', 'Mesaj taslakları'], ['gecmis', 'Geçmiş işlemler'],
] as const
type Tab = (typeof TABS)[number][0]

const yesNo = (v: boolean | null) => (v === null ? <span className="text-muted">Bilinmiyor</span> : v ? '✓ Var' : '✕ Yok')

const kindLabel: Record<string, string> = {
  dns_nxdomain: 'Alan adı çözümlenemedi (kayıt yok)', dns_error: 'DNS geçici hata', http_404: 'HTTP 404', http_410: 'HTTP 410',
  http_403: 'HTTP 403 (erişim engeli)', http_429: 'HTTP 429 (rate limit)', http_5xx: 'Sunucu hatası (5xx)', timeout: 'Zaman aşımı',
  tls_error: 'TLS/sertifika hatası', connection_error: 'Bağlantı hatası', too_many_redirects: 'Çok fazla yönlendirme',
  blocked_captcha: 'Bot koruması/captcha (aşılmadı)', blocked_ssrf: 'Güvenlik nedeniyle ziyaret edilmedi', robots_disallowed: 'robots.txt izin vermiyor',
  login_wall: 'Giriş duvarı (aşılmadı)', parked_domain: 'Park edilmiş alan adı', invalid_url: 'Geçersiz URL', worker_error: 'Analiz işçisi yanıt vermedi',
  manual_confirmation: 'Elle doğrulandı', non_html: 'HTML olmayan yanıt', empty_page: 'Boş sayfa',
}

function AnalysisCard({ a }: { a: Analysis }) {
  return (
    <div className="rounded-lg border border-line p-3">
      <div className="flex flex-wrap items-center gap-2">
        <WebsiteStatusBadge status={a.status} />
        <Badge tone="neutral">Güven: {a.confidence === 'High' ? 'Yüksek' : a.confidence === 'Medium' ? 'Orta' : 'Düşük'}</Badge>
        {a.isMock && <MockBadge />}
        {a.isManual && <Badge tone="accent" icon="✎">Elle doğrulama</Badge>}
        <span className="text-xs text-muted">{fmtDate(a.checkedAt)} · {a.analyzerVersion}</span>
      </div>
      <dl className="mt-2 grid gap-x-6 gap-y-1 sm:grid-cols-2">
        <dt className="text-muted">Son URL</dt><dd className="break-all">{a.finalUrl ?? '—'}</dd>
        <dt className="text-muted">HTTP durumu</dt><dd>{a.httpStatusCode ?? '—'}</dd>
        <dt className="text-muted">Sayfa başlığı</dt><dd>{a.pageTitle ?? '—'}</dd>
        <dt className="text-muted">Başarısızlık türü</dt><dd>{a.failureKind ? (kindLabel[a.failureKind] ?? a.failureKind) : '—'}</dd>
        <dt className="text-muted">İletişim sayfası</dt><dd>{yesNo(a.hasContactPage)}</dd>
        <dt className="text-muted">Hizmetler sayfası</dt><dd>{yesNo(a.hasServicesPage)}</dd>
        <dt className="text-muted">Hakkımızda sayfası</dt><dd>{yesNo(a.hasAboutPage)}</dd>
        <dt className="text-muted">Randevu/teklif akışı</dt><dd>{yesNo(a.hasBookingFlow)}</dd>
        <dt className="text-muted">Mobil görünüm</dt><dd>{a.mobileViewportStatus === 'Passed' ? '✓ Geçti' : a.mobileViewportStatus === 'Failed' ? '✕ Sorun var' : 'Kontrol edilmedi'}</dd>
      </dl>
      {a.warnings.length > 0 && <ul className="mt-2 list-disc pl-5 text-warn">{a.warnings.map((w) => <li key={w}>{w}</li>)}</ul>}
      <details className="mt-2">
        <summary className="cursor-pointer text-muted">Kanıt (ham)</summary>
        <pre className="mt-1 overflow-x-auto rounded bg-bg p-2 text-xs">{JSON.stringify(a.evidence, null, 2)}</pre>
      </details>
    </div>
  )
}

function ConsentForm({ id, channel }: { id: string; channel: ContactChannel }) {
  const [state, setState] = useState({ consentStatus: 'Granted' as ConsentStatus, source: '', evidence: '', legal: 'NotReviewed' as LegalReviewStatus, iys: '' })
  const [err, setErr] = useState<string | null>(null)
  const save = useAction(() => recordConsent(id, {
    channel, consentStatus: state.consentStatus, consentSource: state.source, evidenceReference: state.evidence,
    legalBasisReviewStatus: state.legal, iysStatus: state.iys,
  }), [qk.business(id)], { onError: (e) => setErr(errorText(e)), onSuccess: () => setErr(null) })
  return (
    <form className="mt-3 grid gap-3 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); save.mutate() }}>
      <Field label="İzin durumu" htmlFor="cs">
        <select id="cs" className="input" value={state.consentStatus} onChange={(e) => setState({ ...state, consentStatus: e.target.value as ConsentStatus })}>
          <option value="Granted">İzin verildi</option><option value="Denied">Reddedildi</option><option value="Revoked">Geri çekildi</option><option value="Unknown">Bilinmiyor</option>
        </select>
      </Field>
      <Field label="İzin kaynağı" htmlFor="src"><input id="src" className="input" value={state.source} onChange={(e) => setState({ ...state, source: e.target.value })} /></Field>
      <Field label="Kanıt referansı" htmlFor="ev"><input id="ev" className="input" value={state.evidence} onChange={(e) => setState({ ...state, evidence: e.target.value })} /></Field>
      <Field label="Yasal dayanak incelemesi" htmlFor="lg">
        <select id="lg" className="input" value={state.legal} onChange={(e) => setState({ ...state, legal: e.target.value as LegalReviewStatus })}>
          <option value="NotReviewed">İncelenmedi</option><option value="Approved">Onaylandı</option><option value="Rejected">Reddedildi</option>
        </select>
      </Field>
      <Field label="İYS durumu" htmlFor="iys"><input id="iys" className="input" value={state.iys} onChange={(e) => setState({ ...state, iys: e.target.value })} /></Field>
      <div className="flex items-end"><button type="submit" className="btn" disabled={save.isPending}>İzin kaydı ekle ({channelLabel[channel]})</button></div>
      {err && <div className="sm:col-span-2"><Notice tone="bad">{err}</Notice></div>}
      <p className="text-xs text-muted sm:col-span-2">Reddedildi/Geri çekildi kayıtları işletmeyi kalıcı olarak iletişim istemeyenler listesine ekler.</p>
    </form>
  )
}

export function BusinessDetailPage() {
  const { id = '' } = useParams()
  const nav = useNavigate()
  const q = useBusiness(id)
  const [tab, setTab] = useState<Tab>('genel')
  const [dialog, setDialog] = useState<'nosite' | 'suppress' | null>(null)
  const [note, setNote] = useState('')
  const [reason, setReason] = useState('')
  const [channel, setChannel] = useState<ContactChannel>('Email')
  const [includeDemo, setIncludeDemo] = useState(false)
  const [msg, setMsg] = useState<{ tone: 'ok' | 'bad'; text: string } | null>(null)

  const inv = [qk.business(id), ['businesses']]
  const ok = (text: string) => () => { setMsg({ tone: 'ok', text }); setDialog(null) }
  const bad = (e: Error) => { setMsg({ tone: 'bad', text: errorText(e) }); setDialog(null) }
  const reanalyzeM = useAction(() => reanalyze(id), inv, { onSuccess: ok('Yeniden analiz sıraya alındı.'), onError: bad })
  const noSiteM = useAction(() => confirmNoWebsite(id, note), inv, { onSuccess: ok('"Web sitesi yok" elle doğrulandı ve kayda geçti.'), onError: bad })
  const reviewedM = useAction(() => markReviewed(id), inv, { onSuccess: ok('İncelendi olarak işaretlendi.'), onError: bad })
  const suppressM = useAction(() => suppressBusiness(id, reason), [...inv, ['suppression']], { onSuccess: ok('İşletme iletişim istemeyenler listesine eklendi.'), onError: bad })
  const pickM = useAction((tid: string) => selectTemplate(id, tid), inv, { onError: bad })
  const draftM = useAction(() => createDraft(id, { channel, includeDemoUrl: includeDemo }), [...inv, ['drafts']], {
    onSuccess: (d) => nav(`/mesajlar?draft=${d.id}`), onError: bad,
  })

  if (q.isLoading) return <Spinner />
  if (q.isError) return <ErrorState error={q.error} onRetry={() => q.refetch()} />
  const d: Detail = q.data!
  const s = d.summary

  return (
    <div>
      <PageHeader
        title={s.name}
        subtitle={<span className="flex flex-wrap items-center gap-2">{s.cityName} · {s.sectorName} <WebsiteStatusBadge status={s.websiteStatus} /> <ScoreBadge score={s.score} /> {s.isMock && <MockBadge />}</span>}
        actions={<>
          <button type="button" className="btn" disabled={s.websiteKind !== 'Own' || reanalyzeM.isPending} onClick={() => reanalyzeM.mutate()}
            title={s.websiteKind !== 'Own' ? 'Analiz edilecek kendi web sitesi adresi yok' : undefined}>Yeniden analiz et</button>
          {s.reviewStatus === 'NeedsReview' && <button type="button" className="btn" onClick={() => reviewedM.mutate()}>İncelendi olarak işaretle</button>}
          {s.websiteStatus !== 'NotFound' && s.websiteStatus !== 'Active' && <button type="button" className="btn" onClick={() => setDialog('nosite')}>"Site yok" olarak doğrula</button>}
          {!d.isSuppressed && <button type="button" className="btn btn-danger" onClick={() => setDialog('suppress')}>İletişim istemiyor</button>}
        </>}
      />
      {msg && <div className="mb-3"><Notice tone={msg.tone}>{msg.text}</Notice></div>}
      {d.isSuppressed && <div className="mb-3"><Notice tone="bad"><strong>Bu işletme iletişim istemeyenler listesinde.</strong> Mesaj gönderilemez.</Notice></div>}
      {s.websiteStatus === 'Unverified' && s.websiteKind !== 'Own' && (
        <div className="mb-3"><Notice tone="warn">Kaynakta web sitesi alanı {s.websiteKind === 'SocialOnly' ? 'yalnızca sosyal medya/liste profili içeriyor' : 'boş'}. Bu, <strong>"web sitesi yok" anlamına gelmez</strong>; alternatif kaynaklarla doğrulayın.</Notice></div>
      )}

      <div role="tablist" aria-label="İşletme bölümleri" className="mb-4 flex gap-1 overflow-x-auto border-b border-line">
        {TABS.map(([key, label]) => (
          <button key={key} role="tab" type="button" id={`tab-${key}`} aria-selected={tab === key} aria-controls={`panel-${key}`}
            onClick={() => setTab(key)} className={`whitespace-nowrap border-b-2 px-3 py-2 ${tab === key ? 'border-accent font-semibold text-accent' : 'border-transparent text-muted'}`}>
            {label}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`}>
        {tab === 'genel' && (
          <Card title="Genel bilgiler">
            <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
              <dt className="text-muted">Dijital durum</dt><dd><strong>{digitalStateLabel[d.digitalState]}</strong></dd>
              <dt className="text-muted">Adres</dt><dd>{d.address ?? '—'}</dd>
              <dt className="text-muted">Telefon (kamuya açık)</dt><dd>{d.publicPhone ?? '—'}</dd>
              <dt className="text-muted">Web sitesi (kaynakta)</dt><dd className="break-all">{s.websiteUrl ?? '—'}</dd>
              <dt className="text-muted">İşletme durumu</dt><dd>{d.isOperational ? 'Aktif (kaynak bildirimi)' : 'Aktif değil'}</dd>
              <dt className="text-muted">İnceleme</dt><dd>{s.reviewStatus === 'Reviewed' ? '✓ İncelendi' : '! İnceleme gerekli'}</dd>
              <dt className="text-muted">İyileştirme sinyalleri</dt><dd>{d.improvementSignals.length ? d.improvementSignals.join(', ') : '—'}</dd>
            </dl>
            {d.duplicates.length > 0 && (
              <div className="mt-3"><Notice tone="warn">Olası mükerrer: {d.duplicates.map((x) => <Link key={x.id} className="mr-2 underline" to={`/isletmeler/${x.otherBusinessId}`}>{x.otherName} ({x.reason})</Link>)}</Notice></div>
            )}
          </Card>
        )}

        {tab === 'kaynak' && (
          <Card title="Kaynak ve doğrulama">
            <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
              <dt className="text-muted">Sağlayıcı</dt><dd>{s.provider}</dd>
              <dt className="text-muted">Kaynaktan alınma</dt><dd>{fmtDate(s.sourceRetrievedAt)}</dd>
              <dt className="text-muted">Son doğrulama</dt><dd>{fmtDate(d.lastVerifiedAt)}</dd>
              <dt className="text-muted">Profil bağlantısı</dt><dd className="break-all">{d.businessProfileUrl ?? '—'}</dd>
              <dt className="text-muted">Veri türü</dt><dd>{s.isMock ? 'Mock (örnek) veri' : 'Gerçek kaynak verisi'}</dd>
            </dl>
          </Card>
        )}

        {tab === 'analiz' && (
          <div className="space-y-3">
            {d.analyses.length === 0 && <Notice tone="accent">Henüz analiz yapılmadı{s.websiteKind !== 'Own' ? ' (analiz edilecek kendi web sitesi yok)' : ''}.</Notice>}
            {d.analyses.map((a) => <AnalysisCard key={a.id} a={a} />)}
          </div>
        )}

        {tab === 'iletisim' && (
          <Card title="İletişim bilgileri ve izinler">
            <p className="mb-2 text-muted">Kamuya açık bir telefon/e-posta bilgisine sahip olmak, ticari ileti gönderme izni anlamına gelmez.</p>
            <ul className="space-y-1">
              {d.publicPhone && <li>📞 {d.publicPhone} <span className="text-xs text-muted">(kaynakta)</span></li>}
              {d.contacts.map((c) => <li key={c.id}>{channelLabel[c.channel]}: {c.value} <span className="text-xs text-muted">· {c.verificationStatus}</span></li>)}
              {!d.publicPhone && d.contacts.length === 0 && <li className="text-muted">Kamuya açık iletişim bilgisi yok.</li>}
            </ul>
            <h3 className="mt-4 font-medium">İzin kayıtları</h3>
            {d.consents.length === 0 ? <p className="text-muted">İzin kaydı yok → gönderim engelli.</p> : (
              <ul className="mt-1 space-y-1">{d.consents.map((c) => (
                <li key={c.id}>{channelLabel[c.channel]}: <strong>{c.consentStatus}</strong> · Yasal inceleme: {c.legalBasisReviewStatus} · {c.consentSource ?? '—'}</li>
              ))}</ul>
            )}
            <ConsentForm id={id} channel={channel} />
          </Card>
        )}

        {tab === 'tasarim' && (
          <Card title="Eşleşen tasarım">
            {d.templateMatches.every((m) => m.status === 'NoTemplate') && <Notice tone="warn">Bu sektör için aktif tasarım yok. <Link className="underline" to="/tasarimlar">Tasarımlar</Link> sayfasından ekleyebilirsiniz.</Notice>}
            <ul className="mt-2 space-y-2">
              {d.templateMatches.filter((m) => m.templateId).map((m) => (
                <li key={m.id} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line p-3">
                  <div>
                    <p className="font-medium">{m.templateName} {m.status === 'Accepted' && <Badge tone="ok" icon="✓">Seçildi</Badge>}</p>
                    <p className="text-xs text-muted">{m.matchReason} · Eşleşme {Math.round(m.matchScore * 100)}%</p>
                    <p className="text-xs">{m.demoUrl ? <a className="text-accent underline" href={m.demoUrl} target="_blank" rel="noreferrer noopener">Demo bağlantısı</a> : <span className="text-muted">Demo bağlantısı tanımlı değil (mesaja link eklenmez)</span>}</p>
                  </div>
                  {m.status !== 'Accepted' && <button type="button" className="btn" onClick={() => pickM.mutate(m.templateId!)}>Bunu seç</button>}
                </li>
              ))}
            </ul>
          </Card>
        )}

        {tab === 'puan' && (
          <Card title="Lead score açıklaması">
            {!d.score ? <p className="text-muted">Henüz puanlanmadı.</p> : (
              <>
                <p className="mb-2 text-lg font-semibold">{d.score.totalScore}/100 <span className="text-xs font-normal text-muted">· {d.score.scoreVersion} · {fmtDate(d.score.evaluatedAt)}</span></p>
                <div className="table-wrap"><table className="grid"><thead><tr><th>Kural</th><th>Puan</th><th>Açıklama</th></tr></thead>
                  <tbody>{d.score.items.map((i) => <tr key={i.ruleCode}><td><code>{i.ruleCode}</code></td><td className={i.points < 0 ? 'text-bad' : ''}>{i.points > 0 ? `+${i.points}` : i.points}</td><td>{i.explanation}</td></tr>)}</tbody></table></div>
                {d.score.sendingBlocked && <div className="mt-3"><Notice tone="bad">Gönderim engeli: iletişim izni/yasal uygunluk belirsiz veya işletme listede. Yüksek puan bu engeli aşmaz.</Notice></div>}
              </>
            )}
          </Card>
        )}

        {tab === 'taslaklar' && (
          <Card title="Mesaj taslakları">
            <div className="mb-4 flex flex-wrap items-end gap-3">
              <Field label="Kanal" htmlFor="ch">
                <select id="ch" className="input" value={channel} onChange={(e) => setChannel(e.target.value as ContactChannel)}>
                  {Object.entries(channelLabel).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                </select>
              </Field>
              <label className="flex items-center gap-2"><input type="checkbox" checked={includeDemo} onChange={(e) => setIncludeDemo(e.target.checked)} /> Demo bağlantısını ekle (varsa)</label>
              <button type="button" className="btn btn-primary" disabled={draftM.isPending || d.isSuppressed} onClick={() => draftM.mutate()}>Taslak oluştur</button>
            </div>
            {d.drafts.length === 0 ? <p className="text-muted">Bu işletme için taslak yok.</p> : (
              <ul className="space-y-1">{d.drafts.map((x) => (
                <li key={x.id}><Link className="text-accent underline" to={`/mesajlar?draft=${x.id}`}>{channelLabel[x.channel]} taslağı</Link> <MessageStatusBadge status={x.status} /> <span className="text-xs text-muted">{fmtDate(x.updatedAt)}</span></li>
              ))}</ul>
            )}
          </Card>
        )}

        {tab === 'gecmis' && (
          <Card title="Geçmiş işlemler">
            {d.history.length === 0 ? <p className="text-muted">Kayıt yok.</p> : (
              <ul className="space-y-1">{d.history.map((h, i) => <li key={i}><span className="text-xs text-muted">{fmtDate(h.at)}</span> · <code>{h.action}</code> · {h.userId ?? 'sistem'} {h.result && h.result !== 'ok' && <Badge tone="warn">{h.result}</Badge>}</li>)}</ul>
            )}
          </Card>
        )}
      </div>

      <ConfirmDialog open={dialog === 'nosite'} title='"Web sitesi yok" olarak doğrula' confirmLabel="Doğrula" busy={noSiteM.isPending}
        confirmDisabled={note.trim().length < 5} onConfirm={() => noSiteM.mutate()} onCancel={() => setDialog(null)}>
        <p className="mb-2 text-muted">Bu işlem yalnızca sizin yaptığınız alternatif kaynak kontrolüne (arama motoru, sosyal medya, telefon) dayanır.</p>
        <Field label="Doğrulama kaynağı / kanıt (zorunlu)" htmlFor="note"><textarea id="note" rows={3} className="input" value={note} onChange={(e) => setNote(e.target.value)} /></Field>
      </ConfirmDialog>
      <ConfirmDialog open={dialog === 'suppress'} danger title="İletişim istemeyenler listesine ekle" confirmLabel="Listeye ekle" busy={suppressM.isPending}
        confirmDisabled={!reason.trim()} onConfirm={() => suppressM.mutate()} onCancel={() => setDialog(null)}>
        <p className="mb-2 text-muted">Kayıt silinemez; bekleyen taslaklar durdurulur ve işletme sonraki kampanyalarda hedeflenmez.</p>
        <Field label="Neden (zorunlu)" htmlFor="reason"><input id="reason" className="input" value={reason} onChange={(e) => setReason(e.target.value)} /></Field>
      </ConfirmDialog>
    </div>
  )
}
