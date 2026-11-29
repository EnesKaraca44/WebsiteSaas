import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { ApiError, api, buildQuery, errorText, getToken, setToken, setUnauthorizedHandler } from '../api/client'
import { AppRoutes } from '../App'
import { Badge, ConfirmDialog, WebsiteStatusBadge, websiteStatusMeta } from '../components/ui'
import { BusinessDetailPage } from '../pages/BusinessDetail'
import { BusinessList } from '../pages/Businesses'
import { CampaignDetail, CampaignWizard } from '../pages/Campaigns'
import { Login } from '../pages/Login'
import { MessageCenter } from '../pages/Messages'
import { TemplatesPage } from '../pages/Catalog'
import { biz, detail, draft, mockApi, paged, renderApp, systemInfo } from './helpers'
import { render } from '@testing-library/react'

const cities = [
  { id: 'c1', name: 'Konya', countryCode: 'TR', region: null, isActive: true, isSeed: true },
  { id: 'c2', name: 'Adana', countryCode: 'TR', region: null, isActive: true, isSeed: true },
]
const sectors = [
  { id: 's1', name: 'Otel', slug: 'otel', description: null, searchKeywords: [], isActive: true, isSeed: true },
  { id: 's2', name: 'Diş Kliniği', slug: 'dis-klinigi', description: null, searchKeywords: [], isActive: true, isSeed: true },
]

beforeEach(() => { vi.unstubAllGlobals() })

describe('api client', () => {
  it('Bearer token ekler ve sorgu parametrelerini boşları atarak kurar', async () => {
    const calls = mockApi({ 'GET /api/v1/cities': [] })
    setToken('abc')
    await api('/api/v1/cities', { query: { a: 1, b: '', c: undefined, d: false } })
    expect(calls[0].headers.Authorization).toBe('Bearer abc')
    expect(calls[0].query).toBe('?a=1&d=false')
    expect(buildQuery({ x: 'a b' })).toBe('?x=a+b')
  })

  it('hata gövdesini ApiError olarak ayrıştırır (kod, alan hataları)', async () => {
    mockApi({ 'POST /x': { __status: 400, body: { title: 'Doğrulama başarısız', code: 'VALIDATION_FAILED', errors: { Name: ['Ad zorunlu.'] } } } })
    const err = await api('/x', { method: 'POST', body: {} }).catch((e) => e)
    expect(err).toBeInstanceOf(ApiError)
    expect(err.status).toBe(400)
    expect(err.code).toBe('VALIDATION_FAILED')
    expect(errorText(err)).toContain('Ad zorunlu.')
  })

  it('401 gelince token silinir ve oturum kapatma işleyicisi çağrılır', async () => {
    mockApi({ 'GET /y': { __status: 401, body: { title: 'x' } } })
    setToken('abc')
    const onUnauthorized = vi.fn()
    setUnauthorizedHandler(onUnauthorized)
    await expect(api('/y')).rejects.toBeInstanceOf(ApiError)
    expect(getToken()).toBeNull()
    expect(onUnauthorized).toHaveBeenCalledOnce()
    setUnauthorizedHandler(null)
  })

  it('ağ hatasında anlaşılır mesaj verir; 204 boş döner', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => { throw new TypeError('fail') }))
    await expect(api('/z')).rejects.toMatchObject({ status: 0, code: 'NETWORK_ERROR' })
    mockApi({ 'POST /n': { __status: 204 } })
    expect(await api('/n', { method: 'POST' })).toBeUndefined()
  })
})

describe('durum rozetleri', () => {
  it('her web sitesi durumu ikon + metin içerir (renk tek başına değil)', () => {
    for (const [status, meta] of Object.entries(websiteStatusMeta)) {
      const { unmount } = render(<WebsiteStatusBadge status={status as keyof typeof websiteStatusMeta} />)
      const el = screen.getByText(meta.label).closest('span')!
      expect(el.textContent).toContain(meta.icon)
      expect(el).toHaveAttribute('title', meta.hint)
      unmount()
    }
  })

  it('Unverified "site yok" demez; NotFound yalnızca doğrulandı etiketiyle gösterilir', () => {
    expect(websiteStatusMeta.Unverified.label).not.toMatch(/yok/i)
    expect(websiteStatusMeta.NotFound.label).toMatch(/doğrulandı/)
  })

  it('Badge ve ConfirmDialog temel davranışı', async () => {
    const onConfirm = vi.fn()
    const onCancel = vi.fn()
    render(<><Badge icon="✓">Tamam</Badge><ConfirmDialog open title="Silinsin mi?" confirmLabel="Sil" onConfirm={onConfirm} onCancel={onCancel} /></>)
    expect(screen.getByText('Tamam')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Sil' }))
    expect(onConfirm).toHaveBeenCalled()
    await userEvent.click(screen.getByRole('button', { name: 'Vazgeç' }))
    expect(onCancel).toHaveBeenCalled()
  })
})

describe('giriş', () => {
  it('boş ve hatalı e-postada alan hataları gösterir, istek atmaz', async () => {
    const calls = mockApi({})
    renderApp(<Login />, { authed: false })
    await userEvent.click(screen.getByRole('button', { name: 'Giriş yap' }))
    expect(await screen.findByText('E-posta zorunlu.')).toBeInTheDocument()
    expect(screen.getByText('Parola zorunlu.')).toBeInTheDocument()
    await userEvent.type(screen.getByLabelText('E-posta'), 'abc')
    await userEvent.click(screen.getByRole('button', { name: 'Giriş yap' }))
    expect(await screen.findByText('Geçerli bir e-posta girin.')).toBeInTheDocument()
    expect(calls).toHaveLength(0)
  })

  it('hatalı parolada sunucu mesajını gösterir', async () => {
    mockApi({ 'POST /api/v1/auth/login': { __status: 401, body: { title: 'E-posta veya parola hatalı.' } } })
    renderApp(<Login />, { authed: false })
    await userEvent.type(screen.getByLabelText('E-posta'), 'a@b.co')
    await userEvent.type(screen.getByLabelText('Parola'), 'x')
    await userEvent.click(screen.getByRole('button', { name: 'Giriş yap' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('E-posta veya parola hatalı.')
  })

  it('admin@local gibi uzantısız yerel e-postaları reddetmez (gerçek denemede bulunan hata)', async () => {
    const calls = mockApi({ 'POST /api/v1/auth/login': { __status: 401, body: { title: 'x' } } })
    renderApp(<Login />, { authed: false })
    await userEvent.type(screen.getByLabelText('E-posta'), 'admin@local')
    await userEvent.type(screen.getByLabelText('Parola'), 'x')
    await userEvent.click(screen.getByRole('button', { name: 'Giriş yap' }))
    await waitFor(() => expect(calls.some((c) => c.path === '/api/v1/auth/login')).toBe(true))
    expect(screen.queryByText('Geçerli bir e-posta girin.')).toBeNull()
  })

  it('doğru bilgiyle token saklanır; korumalı sayfaya yönlendirilmeden önce giriş zorunludur', async () => {
    mockApi({
      'POST /api/v1/auth/login': { token: 'tok', email: 'a@b.co', role: 'Admin' },
      'GET /api/v1/auth/me': { email: 'a@b.co' },
    })
    renderApp(<Login />, { authed: false })
    await userEvent.type(screen.getByLabelText('E-posta'), 'a@b.co')
    await userEvent.type(screen.getByLabelText('Parola'), 'secret')
    await userEvent.click(screen.getByRole('button', { name: 'Giriş yap' }))
    await waitFor(() => expect(getToken()).toBe('tok'))
  })

  it('giriş yapılmamışsa korumalı rota giriş sayfasına yönlendirir', async () => {
    mockApi({})
    renderApp(<AppRoutes />, { route: '/isletmeler', authed: false })
    expect(await screen.findByRole('heading', { name: 'Lead Platformu' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Giriş yap' })).toBeInTheDocument()
  })
})

describe('kampanya sihirbazı', () => {
  const base = { 'GET /api/v1/cities': cities, 'GET /api/v1/sectors': sectors, 'GET /api/v1/system/info': systemInfo }

  it('şehir ve sektör seçilmeden kaydetmez, doğrulama mesajı gösterir', async () => {
    const calls = mockApi(base)
    renderApp(<CampaignWizard />)
    await screen.findByText('Konya')
    await userEvent.type(screen.getByLabelText('Kampanya adı'), 'Pilot')
    await userEvent.click(screen.getByRole('button', { name: /Taslak olarak kaydet/ }))
    expect(await screen.findByText('En az bir şehir seçin.')).toBeInTheDocument()
    expect(screen.getByText('En az bir sektör seçin.')).toBeInTheDocument()
    expect(calls.some((c) => c.method === 'POST')).toBe(false)
  })

  it('sonuç limiti sınırlarını doğrular', async () => {
    mockApi(base)
    renderApp(<CampaignWizard />)
    await screen.findByText('Konya')
    await userEvent.type(screen.getByLabelText(/Sonuç limiti/), '9999')
    await userEvent.click(screen.getByRole('button', { name: /Taslak olarak kaydet/ }))
    expect(await screen.findByText('Sonuç limiti 1 ile 500 arasında olmalı.')).toBeInTheDocument()
  })

  it('görev sayısını gösterir ve doğru gövdeyle taslak olarak kaydeder (başlatmaz)', async () => {
    const calls = mockApi({
      ...base,
      'POST /api/v1/campaigns': { id: 'k1', name: 'Pilot', status: 'Draft', analysisProfile: 'Standard', maxResultsPerCombination: 20, note: null, createdAt: '2026-01-01T00:00:00Z', startedAt: null, completedAt: null, cities: [], sectors: [], provider: 'mock' },
    })
    renderApp(<CampaignWizard />)
    await userEvent.type(await screen.findByLabelText('Kampanya adı'), '  Pilot  ')
    await userEvent.click(screen.getByLabelText('Konya'))
    await userEvent.click(screen.getByLabelText('Adana'))
    await userEvent.click(screen.getByLabelText('Otel'))
    await userEvent.click(screen.getByLabelText('Diş Kliniği'))
    expect(screen.getByText(/arama görevi oluşacak \(2 şehir × 2 sektör\)/)).toBeInTheDocument()
    expect(screen.getByText(/gerçek fiyatlandırma bilgisi tanımlı değil/)).toBeInTheDocument()
    await userEvent.selectOptions(screen.getByLabelText('Analiz profili'), 'Standard')
    await userEvent.type(screen.getByLabelText(/Sonuç limiti/), '20')
    await userEvent.click(screen.getByRole('button', { name: /Taslak olarak kaydet/ }))
    await waitFor(() => expect(calls.some((c) => c.method === 'POST')).toBe(true))
    const post = calls.find((c) => c.method === 'POST')!
    expect(post.path).toBe('/api/v1/campaigns')
    expect(post.body).toMatchObject({ name: 'Pilot', cityIds: ['c1', 'c2'], sectorIds: ['s1', 's2'], analysisProfile: 'Standard', maxResultsPerCombination: 20 })
    expect(calls.some((c) => c.path.endsWith('/start'))).toBe(false)
  })

  it('sunucu doğrulama hatasını kullanıcıya gösterir', async () => {
    mockApi({ ...base, 'POST /api/v1/campaigns': { __status: 400, body: { title: 'Girdi doğrulaması başarısız.', errors: { CityIds: ['Geçersiz şehir.'] } } } })
    renderApp(<CampaignWizard />)
    await userEvent.type(await screen.findByLabelText('Kampanya adı'), 'X')
    await userEvent.click(screen.getByLabelText('Konya'))
    await userEvent.click(screen.getByLabelText('Otel'))
    await userEvent.click(screen.getByRole('button', { name: /Taslak olarak kaydet/ }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Geçersiz şehir.')
  })
})

describe('kampanya detayı', () => {
  const camp = (status: string) => ({ id: 'k1', name: 'Pilot', status, analysisProfile: 'Basic', maxResultsPerCombination: null, note: null, createdAt: '2026-01-01T00:00:00Z', startedAt: null, completedAt: null, cities: [{ id: 'c1', name: 'Konya' }], sectors: [{ id: 's1', name: 'Otel' }], provider: 'mock' })
  const prog = (status: string) => ({ campaignId: 'k1', status, discovery: { total: 1, pending: 1, running: 0, completed: 0, failed: 0, cancelled: 0, retryScheduled: 0 }, analysis: { total: 0, pending: 0, running: 0, completed: 0, failed: 0, cancelled: 0, retryScheduled: 0 }, businessesFound: 0, itemsFromProvider: 0, duplicatesSkipped: 0, percent: 0, issues: [] })

  it('taslakta başlatma onay penceresi ister; onaylanınca start çağrılır', async () => {
    const calls = mockApi({
      'GET /api/v1/campaigns/k1': camp('Draft'), 'GET /api/v1/campaigns/k1/progress': prog('Draft'),
      'GET /api/v1/businesses': paged([]), 'POST /api/v1/campaigns/k1/start': { __status: 202 },
    })
    renderApp(<CampaignDetail />, { route: '/kampanyalar/k1', path: '/kampanyalar/:id' })
    await userEvent.click(await screen.findByRole('button', { name: 'Araştırmayı başlat' }))
    expect(calls.some((c) => c.path.endsWith('/start'))).toBe(false)
    await userEvent.click(screen.getByRole('button', { name: 'Başlat' }))
    await waitFor(() => expect(calls.some((c) => c.path.endsWith('/start'))).toBe(true))
    expect(screen.getByRole('progressbar')).toBeInTheDocument()
  })

  it('iptal geri alınamaz uyarısıyla onay ister', async () => {
    mockApi({ 'GET /api/v1/campaigns/k1': camp('Running'), 'GET /api/v1/campaigns/k1/progress': prog('Running'), 'GET /api/v1/businesses': paged([]) })
    renderApp(<CampaignDetail />, { route: '/kampanyalar/k1', path: '/kampanyalar/:id' })
    await userEvent.click(await screen.findByRole('button', { name: 'İptal et' }))
    expect(await screen.findByText(/geri alınamaz/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Durdur' })).toBeInTheDocument()
  })

  it('iş bitince kampanya durumu ve sonuç listesi kendiliğinden yenilenir (gerçek denemede bulunan hata)', async () => {
    let finished = false
    mockApi({
      'GET /api/v1/campaigns/k1': () => camp(finished ? 'Completed' : 'Running'),
      'GET /api/v1/campaigns/k1/progress': () => { const p = prog(finished ? 'Completed' : 'Running'); finished = true; return { ...p, percent: finished ? 100 : 0, businessesFound: 1 } },
      'GET /api/v1/businesses': () => paged(finished ? [biz({ name: 'Yeni Bulunan Otel' })] : []),
    })
    renderApp(<CampaignDetail />, { route: '/kampanyalar/k1', path: '/kampanyalar/:id' })
    expect(await screen.findByText('Yeni Bulunan Otel', {}, { timeout: 6000 })).toBeInTheDocument()
    expect(await screen.findByText('Tamamlandı')).toBeInTheDocument()
  }, 10000)

  it('boş sonuçta "işletme yok" demez', async () => {
    mockApi({ 'GET /api/v1/campaigns/k1': camp('Running'), 'GET /api/v1/campaigns/k1/progress': prog('Running'), 'GET /api/v1/businesses': paged([]) })
    renderApp(<CampaignDetail />, { route: '/kampanyalar/k1', path: '/kampanyalar/:id' })
    expect(await screen.findByText(/işletme olmadığı anlamına gelmez/)).toBeInTheDocument()
  })
})

describe('işletme listesi', () => {
  const base = { 'GET /api/v1/cities': cities, 'GET /api/v1/sectors': sectors, 'GET /api/v1/campaigns': [] }

  it('kolonları, MOCK etiketini ve yalnızca sosyal profil notunu gösterir', async () => {
    mockApi({
      ...base,
      'GET /api/v1/businesses': paged([
        biz(), biz({ id: 'b2', name: 'Lale Kafe', isMock: true, websiteStatus: 'Unverified', websiteKind: 'SocialOnly', score: null, matchedTemplate: null }),
      ]),
    })
    renderApp(<BusinessList />, { route: '/isletmeler' })
    expect(await screen.findByText('Akasya Otel')).toBeInTheDocument()
    for (const h of ['İşletme adı', 'Şehir', 'Sektör', 'Web sitesi durumu', 'Puan', 'Eşleşen tasarım', 'Son analiz', 'İşlem'])
      expect(screen.getByRole('columnheader', { name: h })).toBeInTheDocument()
    const row = screen.getByText('Lale Kafe').closest('tr')!
    expect(within(row).getByText('MOCK')).toBeInTheDocument()
    expect(within(row).getByText('Doğrulanmadı')).toBeInTheDocument()
    expect(within(row).getByText('Yalnızca sosyal profil')).toBeInTheDocument()
    expect(within(row).getByText('Tasarım yok')).toBeInTheDocument()
  })

  it('filtre değişince sunucuya doğru sorgu parametreleriyle istek atar ve sayfa 1\'e döner', async () => {
    const calls = mockApi({ ...base, 'GET /api/v1/businesses': paged([biz()], { totalCount: 80, totalPages: 4 }) })
    renderApp(<BusinessList />, { route: '/isletmeler?page=3' })
    await screen.findByText('Akasya Otel')
    await userEvent.selectOptions(screen.getByLabelText('Web sitesi durumu'), 'NotFound')
    await waitFor(() => expect(calls.at(-1)!.query).toContain('websiteStatus=NotFound'))
    expect(calls.at(-1)!.query).not.toContain('page=3')
    await userEvent.selectOptions(screen.getByLabelText('Şehir'), 'c2')
    await waitFor(() => expect(calls.at(-1)!.query).toContain('cityId=c2'))
    expect(calls.at(-1)!.query).toContain('websiteStatus=NotFound')
  })

  it('sayfalama sonraki sayfayı ister', async () => {
    const calls = mockApi({ ...base, 'GET /api/v1/businesses': paged([biz()], { totalCount: 80, totalPages: 4 }) })
    renderApp(<BusinessList />, { route: '/isletmeler' })
    await screen.findByText('Akasya Otel')
    expect(screen.getByText(/80 kayıt · Sayfa 1 \/ 4/)).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Sonraki' }))
    await waitFor(() => expect(calls.at(-1)!.query).toContain('page=2'))
  })

  it('boş sonuç ve hata durumlarını ayrı gösterir', async () => {
    mockApi({ ...base, 'GET /api/v1/businesses': paged([]) })
    const first = renderApp(<BusinessList />, { route: '/isletmeler' })
    expect(await screen.findByText('Sonuç bulunamadı')).toBeInTheDocument()
    first.unmount()

    mockApi({ ...base, 'GET /api/v1/businesses': { __status: 500, body: { title: 'Beklenmeyen bir hata oluştu.' } } })
    renderApp(<BusinessList />, { route: '/isletmeler' })
    expect(await screen.findByRole('alert')).toHaveTextContent('Beklenmeyen bir hata oluştu.')
    expect(screen.getByRole('button', { name: 'Yeniden dene' })).toBeInTheDocument()
  })
})

describe('işletme detayı', () => {
  const route = { route: '/isletmeler/b1', path: '/isletmeler/:id' }

  it('8 sekmeyi gösterir; analiz sekmesi kanıt ve güven seviyesini içerir', async () => {
    mockApi({
      'GET /api/v1/businesses/b1': detail({
        analyses: [{ id: 'a1', status: 'Inaccessible', finalUrl: null, httpStatusCode: null, pageTitle: null, metaDescription: null, hasContactPage: null, hasServicesPage: null, hasAboutPage: null, hasBookingFlow: null, mobileViewportStatus: 'NotChecked', failureKind: 'dns_nxdomain', confidence: 'Medium', warnings: ['Ilk gozlem'], evidence: { engine: 'httpx' }, checkedAt: '2026-01-02T10:00:00Z', analyzerVersion: 'w-1', isMock: false, isManual: false }],
      }, { websiteStatus: 'Inaccessible' }),
    })
    renderApp(<BusinessDetailPage />, route)
    await screen.findByRole('heading', { name: 'Akasya Otel' })
    expect(screen.getAllByRole('tab')).toHaveLength(8)
    await userEvent.click(screen.getByRole('tab', { name: 'Web sitesi analizi' }))
    expect(await screen.findByText('Alan adı çözümlenemedi (kayıt yok)')).toBeInTheDocument()
    expect(screen.getByText('Güven: Orta')).toBeInTheDocument()
    expect(screen.getByText('Ilk gozlem')).toBeInTheDocument()
    expect(screen.getByText(/"engine": "httpx"/)).toBeInTheDocument()
  })

  it('lead score sekmesi her kuralın açıklamasını ve gönderim engelini gösterir', async () => {
    mockApi({ 'GET /api/v1/businesses/b1': detail() })
    renderApp(<BusinessDetailPage />, route)
    await userEvent.click(await screen.findByRole('tab', { name: 'Lead score açıklaması' }))
    expect(await screen.findByText('Kaynak işletmeyi aktif bildiriyor.')).toBeInTheDocument()
    expect(screen.getByText('+15')).toBeInTheDocument()
    expect(screen.getByText(/Yüksek puan bu engeli aşmaz/)).toBeInTheDocument()
  })

  it('kaynakta web sitesi alanı boşsa "site yok anlamına gelmez" uyarısı çıkar', async () => {
    mockApi({ 'GET /api/v1/businesses/b1': detail({ digitalState: 'NoWebsiteEvidence' }, { websiteStatus: 'Unverified', websiteKind: 'None', websiteUrl: null }) })
    renderApp(<BusinessDetailPage />, route)
    expect(await screen.findByText(/anlamına gelmez/)).toBeInTheDocument()
    expect(screen.getByText('Web sitesi kanıtı yok (doğrulama gerekli)')).toBeInTheDocument()
  })

  it('"site yok" doğrulaması kanıt notu girilmeden onaylanamaz', async () => {
    const calls = mockApi({
      'GET /api/v1/businesses/b1': detail({}, { websiteStatus: 'Unverified', websiteKind: 'None', websiteUrl: null }),
      'POST /api/v1/businesses/b1/confirm-no-website': { __status: 204 },
    })
    renderApp(<BusinessDetailPage />, route)
    await userEvent.click(await screen.findByRole('button', { name: '"Site yok" olarak doğrula' }))
    const confirm = screen.getByRole('button', { name: 'Doğrula' })
    expect(confirm).toBeDisabled()
    await userEvent.type(screen.getByLabelText(/Doğrulama kaynağı/), 'abc')
    expect(confirm).toBeDisabled()
    await userEvent.type(screen.getByLabelText(/Doğrulama kaynağı/), 'defg')
    expect(confirm).toBeEnabled()
    await userEvent.click(confirm)
    await waitFor(() => expect(calls.find((c) => c.path.endsWith('confirm-no-website'))?.body).toEqual({ note: 'abcdefg' }))
  })

  it('iletişim istemeyen işletme uyarısı ve taslak oluşturma engeli', async () => {
    mockApi({ 'GET /api/v1/businesses/b1': detail({ isSuppressed: true }) })
    renderApp(<BusinessDetailPage />, route)
    expect(await screen.findByText(/iletişim istemeyenler listesinde/)).toBeInTheDocument()
    await userEvent.click(screen.getByRole('tab', { name: 'Mesaj taslakları' }))
    expect(screen.getByRole('button', { name: 'Taslak oluştur' })).toBeDisabled()
    expect(screen.queryByRole('button', { name: 'İletişim istiyor' })).toBeNull()
  })

  it('demo URL tanımlı değilse bunu açıkça belirtir (link uydurmaz)', async () => {
    mockApi({ 'GET /api/v1/businesses/b1': detail({ templateMatches: [{ id: 'm1', templateId: 't1', templateName: 'Kayra Butik Otel', demoUrl: null, matchScore: 1, matchReason: 'Sektör eşleşti', status: 'Suggested' }] }) })
    renderApp(<BusinessDetailPage />, route)
    await userEvent.click(await screen.findByRole('tab', { name: 'Eşleşen tasarım' }))
    expect(await screen.findByText(/Demo bağlantısı tanımlı değil/)).toBeInTheDocument()
  })
})

describe('mesaj merkezi', () => {
  const route = { route: '/mesajlar?draft=d1' }
  const lists = (d: ReturnType<typeof draft>) => ({ 'GET /api/v1/drafts': paged([d]) })

  it('tam metni gösterir; engel nedenlerini listeler; Gönder devre dışıdır', async () => {
    mockApi(lists(draft({ status: 'Approved', approvedBy: 'a@b.co', approvedAt: '2026-01-01T10:00:00Z' })))
    renderApp(<MessageCenter />, route)
    expect(await screen.findByLabelText(/Mesaj içeriği/)).toHaveValue('Merhaba, test mesajı.')
    expect(screen.getByText(/Gönderim engelli \(2 neden\)/)).toBeInTheDocument()
    expect(screen.getByText('SENDING_DISABLED')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Gönder' })).toBeDisabled()
  })

  it('onay, "tam metni okudum" işaretlenmeden verilemez ve onaylanan metni sunucuya gönderir', async () => {
    const calls = mockApi({ ...lists(draft()), 'POST /api/v1/drafts/d1/approve': draft({ status: 'Approved' }) })
    renderApp(<MessageCenter />, route)
    const approve = await screen.findByRole('button', { name: 'Onayla' })
    expect(approve).toBeDisabled()
    await userEvent.click(screen.getByRole('checkbox', { name: /tamamını okudum/ }))
    expect(approve).toBeEnabled()
    await userEvent.click(approve)
    await waitFor(() => expect(calls.find((c) => c.path.endsWith('/approve'))?.body).toEqual({ confirmedBody: 'Merhaba, test mesajı.' }))
  })

  it('metin düzenlenince onay/gönderim kilitlenir ve önce kaydetme gerekir', async () => {
    const calls = mockApi({ ...lists(draft()), 'PUT /api/v1/drafts/d1': draft({ body: 'Yeni metin', status: 'Draft' }) })
    renderApp(<MessageCenter />, route)
    const body = await screen.findByLabelText(/Mesaj içeriği/)
    await userEvent.click(screen.getByRole('checkbox', { name: /tamamını okudum/ }))
    await userEvent.type(body, ' ek')
    expect(screen.getByRole('button', { name: 'Onayla' })).toBeDisabled()
    await userEvent.click(screen.getByRole('button', { name: /Kaydet/ }))
    await waitFor(() => expect(calls.find((c) => c.method === 'PUT')?.body).toMatchObject({ body: 'Merhaba, test mesajı. ek' }))
  })

  it('tüm kontroller geçince Gönder açılır; gönderim ayrı bir onayla ve Idempotency-Key ile yapılır', async () => {
    const ok = draft({ status: 'Approved', compliance: { passed: true, reasons: [] }, approvedBy: 'a@b.co', approvedAt: '2026-01-01T10:00:00Z' })
    const calls = mockApi({ ...lists(ok), 'POST /api/v1/outreach/d1/send': { id: 'l1', status: 'Sent', providerMessageId: 'x' } })
    renderApp(<MessageCenter />, route)
    expect(await screen.findByText('Tüm kontroller geçti.')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Gönder' }))
    expect(calls.some((c) => c.path.includes('/send'))).toBe(false)
    const dialog = await screen.findByRole('dialog')
    expect(within(dialog).getByText(/Geri alınamaz/)).toBeInTheDocument()
    await userEvent.click(within(dialog).getByRole('button', { name: 'Gönder' }))
    await waitFor(() => expect(calls.find((c) => c.path.includes('/send'))).toBeTruthy())
    expect(calls.find((c) => c.path.includes('/send'))!.headers['Idempotency-Key']).toBeTruthy()
  })

  it('doğrulama uyarılarını (iddia hataları) gösterir', async () => {
    mockApi(lists(draft({ status: 'Draft', warnings: ['UNVERIFIED_NO_WEBSITE_CLAIM: doğrulanmamış iddia'] })))
    renderApp(<MessageCenter />, route)
    expect(await screen.findByText(/UNVERIFIED_NO_WEBSITE_CLAIM/)).toBeInTheDocument()
  })

  it('boş listede yönlendirici boş durum gösterir', async () => {
    mockApi({ 'GET /api/v1/drafts': paged([]) })
    renderApp(<MessageCenter />, { route: '/mesajlar' })
    expect(await screen.findAllByText(/Taslak yok|Bir taslak seçin/)).not.toHaveLength(0)
  })
})

describe('tasarımlar', () => {
  it('URL biçimini doğrular ve demo URL boş bırakılabilir', async () => {
    const calls = mockApi({
      'GET /api/v1/templates': [], 'GET /api/v1/sectors': sectors,
      'POST /api/v1/templates': { id: 't1' },
    })
    renderApp(<TemplatesPage />)
    await userEvent.click(await screen.findByRole('button', { name: 'Yeni tasarım' }))
    await userEvent.type(screen.getByLabelText('Ad'), 'Yeni')
    await userEvent.selectOptions(screen.getByLabelText('Sektör'), 's1')
    await userEvent.type(screen.getByLabelText(/Gerçek demo URL/), 'javascript:alert(1)')
    await userEvent.click(screen.getByRole('button', { name: 'Kaydet' }))
    expect(await screen.findByText(/geçerli bir adres girin/)).toBeInTheDocument()
    expect(calls.some((c) => c.method === 'POST')).toBe(false)
    await userEvent.clear(screen.getByLabelText(/Gerçek demo URL/))
    await userEvent.click(screen.getByRole('button', { name: 'Kaydet' }))
    await waitFor(() => expect(calls.find((c) => c.method === 'POST')?.body).toMatchObject({ name: 'Yeni', sectorId: 's1', demoUrl: null }))
  })
})
