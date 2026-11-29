import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { errorText } from '../api/client'
import { draftAction, sendDraft, updateDraft, useAction, useDrafts, useOutreachLogs } from '../api/hooks'
import type { Draft, MessageStatus } from '../api/types'
import {
  Badge, Card, ConfirmDialog, EmptyState, ErrorState, MessageStatusBadge, MockBadge, Notice, PageHeader, Pagination, Spinner,
  channelLabel, fmtDate, messageStatusLabel,
} from '../components/ui'

const STATUSES: MessageStatus[] = ['Draft', 'PendingReview', 'Approved', 'Blocked', 'Rejected', 'Sent', 'Failed', 'Suppressed']

function DraftEditor({ draft }: { draft: Draft }) {
  const [subject, setSubject] = useState(draft.subject ?? '')
  const [body, setBody] = useState(draft.body)
  const [read, setRead] = useState(false)
  const [msg, setMsg] = useState<{ tone: 'ok' | 'bad'; text: string } | null>(null)
  const [confirmSend, setConfirmSend] = useState(false)
  const sendKey = useRef(crypto.randomUUID())
  const dirty = body !== draft.body || subject !== (draft.subject ?? '')
  const inv = [['drafts'], ['outreach'], ['dash-summary']]

  useEffect(() => { setSubject(draft.subject ?? ''); setBody(draft.body); setRead(false) }, [draft.id, draft.body, draft.subject, draft.status])

  const fail = (e: Error) => { setMsg({ tone: 'bad', text: errorText(e) }); setConfirmSend(false) }
  const save = useAction(() => updateDraft(draft.id, { subject: subject || null, body }), inv, { onSuccess: () => setMsg({ tone: 'ok', text: 'Kaydedildi. Onay gerekiyorsa yeniden onaylamanız gerekir.' }), onError: fail })
  const submit = useAction(() => draftAction(draft.id, 'submit-review'), inv, { onSuccess: () => setMsg({ tone: 'ok', text: 'İncelemeye gönderildi.' }), onError: fail })
  const approve = useAction(() => draftAction(draft.id, 'approve', { confirmedBody: draft.body }), inv, { onSuccess: () => setMsg({ tone: 'ok', text: 'Onaylandı.' }), onError: fail })
  const reject = useAction(() => draftAction(draft.id, 'reject', { reason: 'Panelden reddedildi' }), inv, { onSuccess: () => setMsg({ tone: 'ok', text: 'Reddedildi.' }), onError: fail })
  const send = useAction(() => sendDraft(draft.id, sendKey.current), inv, {
    onSuccess: (l) => { setConfirmSend(false); setMsg(l.status === 'Sent' ? { tone: 'ok', text: 'Gönderildi (kayıt oluşturuldu).' } : { tone: 'bad', text: 'Gönderim tamamlanamadı.' }) },
    onError: fail,
  })

  const editable = !['Sent', 'Queued', 'Suppressed', 'Cancelled'].includes(draft.status)
  const canSend = draft.status === 'Approved' && draft.compliance.passed && !dirty
  const warnings = draft.warnings

  return (
    <Card title={<span className="flex flex-wrap items-center gap-2"><Link className="text-accent underline" to={`/isletmeler/${draft.businessId}`}>{draft.businessName}</Link>
      <MessageStatusBadge status={draft.status} /> {draft.isMock && <MockBadge />}</span>}
      actions={<span className="text-xs text-muted">{channelLabel[draft.channel]} · {draft.isManual ? 'Elle yazıldı' : `${draft.modelName} / ${draft.promptVersion}`}</span>}>
      {msg && <div className="mb-3"><Notice tone={msg.tone}>{msg.text}</Notice></div>}

      {warnings.length > 0 && (
        <div className="mb-3"><Notice tone="warn">
          <p className="font-medium">Doğrulama uyarıları</p>
          <ul className="list-disc pl-5">{warnings.map((w) => <li key={w}>{w}</li>)}</ul>
        </Notice></div>
      )}

      {draft.channel === 'Email' && (
        <div className="mb-3">
          <label htmlFor="subject" className="mb-1 block text-sm font-medium">Konu</label>
          <input id="subject" className="input" value={subject} disabled={!editable} onChange={(e) => setSubject(e.target.value)} />
        </div>
      )}
      <label htmlFor="body" className="mb-1 block text-sm font-medium">Mesaj içeriği (gönderilecek tam metin)</label>
      <textarea id="body" rows={11} className="input font-mono" value={body} disabled={!editable} onChange={(e) => setBody(e.target.value)} />
      {draft.demoUrl && <p className="mt-1 text-xs">Demo bağlantısı: <a className="text-accent underline" href={draft.demoUrl} target="_blank" rel="noreferrer noopener">{draft.demoUrl}</a></p>}

      <section aria-label="Uygunluk kontrolü" className="mt-4 rounded-lg border border-line p-3">
        <h3 className="mb-1 font-medium">Uygunluk / izin kontrolü</h3>
        {draft.compliance.passed
          ? <Notice tone="ok">Tüm kontroller geçti.</Notice>
          : <Notice tone="bad"><p className="font-medium">Gönderim engelli ({draft.compliance.reasons.length} neden)</p>
              <ul className="list-disc pl-5">{draft.compliance.reasons.map((r) => <li key={r.code}><code>{r.code}</code> — {r.message}</li>)}</ul></Notice>}
      </section>

      {draft.status === 'PendingReview' && (
        <label className="mt-4 flex items-start gap-2">
          <input type="checkbox" checked={read} onChange={(e) => setRead(e.target.checked)} />
          <span>Yukarıdaki metnin <strong>tamamını okudum</strong>; tam olarak bu metnin gönderilmesini onaylıyorum.</span>
        </label>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        {editable && <button type="button" className="btn" disabled={!dirty || save.isPending || !body.trim()} onClick={() => save.mutate()}>Kaydet (düzenle)</button>}
        {['Draft', 'Blocked'].includes(draft.status) && <button type="button" className="btn" disabled={dirty || submit.isPending} title={dirty ? 'Önce değişiklikleri kaydedin' : undefined} onClick={() => submit.mutate()}>İncelemeye gönder</button>}
        {draft.status === 'PendingReview' && <button type="button" className="btn btn-primary" disabled={!read || dirty || approve.isPending} onClick={() => approve.mutate()}>Onayla</button>}
        {['PendingReview', 'Draft'].includes(draft.status) && <button type="button" className="btn btn-danger" disabled={reject.isPending} onClick={() => reject.mutate()}>Reddet</button>}
        <button type="button" className="btn btn-primary" disabled={!canSend || send.isPending} onClick={() => setConfirmSend(true)}
          title={canSend ? undefined : 'Gönderim için taslak onaylı olmalı ve tüm uygunluk kontrolleri geçmeli'}>Gönder</button>
      </div>
      <p className="mt-2 text-xs text-muted">Kimlik: {draft.approvedBy ? `Onaylayan ${draft.approvedBy} · ${fmtDate(draft.approvedAt)}` : 'Henüz onaylanmadı'}</p>

      <ConfirmDialog open={confirmSend} danger title="Mesajı gönder" confirmLabel="Gönder" busy={send.isPending} onConfirm={() => send.mutate()} onCancel={() => setConfirmSend(false)}>
        <p>Bu mesaj <strong>{draft.businessName}</strong> işletmesine <strong>{channelLabel[draft.channel]}</strong> kanalıyla gönderilecek. Geri alınamaz.</p>
        <pre className="mt-2 max-h-48 overflow-auto whitespace-pre-wrap rounded bg-bg p-2 text-xs">{draft.body}</pre>
      </ConfirmDialog>
    </Card>
  )
}

export function MessageCenter() {
  const [sp, setSp] = useSearchParams()
  const [status, setStatus] = useState<MessageStatus | ''>('')
  const [page, setPage] = useState(1)
  const q = useDrafts(status, page)
  const selectedId = sp.get('draft')
  const selected = q.data?.items.find((d) => d.id === selectedId) ?? q.data?.items[0]

  return (
    <div>
      <PageHeader title="Mesaj Merkezi" subtitle="Taslakları inceleyin, düzenleyin, onaylayın. Gönderim yalnızca tüm uygunluk kontrolleri geçerse mümkündür." />
      {q.isLoading && <Spinner />}
      {q.isError && <ErrorState error={q.error} onRetry={() => q.refetch()} />}
      <div className="grid gap-4 lg:grid-cols-[22rem_minmax(0,1fr)]">
        <div>
          <label className="mb-2 block">Durum
            <select className="input mt-1" value={status} onChange={(e) => { setStatus(e.target.value as MessageStatus | ''); setPage(1) }}>
              <option value="">Tümü</option>{STATUSES.map((s) => <option key={s} value={s}>{messageStatusLabel(s)}</option>)}
            </select>
          </label>
          {q.data?.items.length === 0 && <EmptyState title="Taslak yok" hint="Bir işletmenin detay sayfasından taslak oluşturun." />}
          <ul className="space-y-2" aria-label="Taslak listesi">
            {q.data?.items.map((d) => (
              <li key={d.id}>
                <button type="button" onClick={() => setSp({ draft: d.id })} aria-current={selected?.id === d.id}
                  className={`w-full rounded-lg border p-3 text-left ${selected?.id === d.id ? 'border-accent bg-accent-soft' : 'border-line bg-surface'}`}>
                  <p className="font-medium">{d.businessName}</p>
                  <p className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted">{channelLabel[d.channel]} <MessageStatusBadge status={d.status} />
                    {!d.compliance.passed && <Badge tone="bad" icon="⛔">Engelli</Badge>}</p>
                </button>
              </li>
            ))}
          </ul>
          {q.data && q.data.totalPages > 1 && <Pagination page={page} totalPages={q.data.totalPages} totalCount={q.data.totalCount} onPage={setPage} />}
        </div>
        <div className="min-w-0">{selected ? <DraftEditor draft={selected} /> : !q.isLoading && <EmptyState title="Bir taslak seçin" />}</div>
      </div>
    </div>
  )
}

export function OutreachHistory() {
  const [page, setPage] = useState(1)
  const q = useOutreachLogs(page)
  return (
    <div>
      <PageHeader title="İletişim Geçmişi" subtitle="Gönderim denemeleri, engellenenler ve sonuçları" />
      {q.isLoading && <Spinner />}
      {q.isError && <ErrorState error={q.error} onRetry={() => q.refetch()} />}
      {q.data?.items.length === 0 && <EmptyState title="Henüz gönderim denemesi yok" />}
      {q.data && q.data.items.length > 0 && (
        <>
          <div className="table-wrap rounded-xl border border-line bg-surface">
            <table className="grid">
              <thead><tr><th>Zaman</th><th>İşletme</th><th>Kanal</th><th>Durum</th><th>Sağlayıcı kimliği</th><th>Neden</th></tr></thead>
              <tbody>{q.data.items.map((l) => (
                <tr key={l.id}>
                  <td>{fmtDate(l.attemptedAt)}</td>
                  <td><Link className="text-accent underline" to={`/isletmeler/${l.businessId}`}>{l.businessName}</Link></td>
                  <td>{channelLabel[l.channel]}</td><td><MessageStatusBadge status={l.status} /></td>
                  <td>{l.providerMessageId ?? '—'}</td><td className="text-xs">{l.failureCode ? `${l.failureCode}: ${l.failureMessage ?? ''}` : '—'}</td>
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
