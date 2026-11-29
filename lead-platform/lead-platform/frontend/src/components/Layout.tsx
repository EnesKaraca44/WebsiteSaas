import { NavLink, Outlet } from 'react-router-dom'
import { useSystemInfo } from '../api/hooks'
import { useAuth } from '../auth/AuthContext'
import { Notice } from './ui'

const nav = [
  { to: '/', label: 'Dashboard', end: true },
  { to: '/kampanyalar', label: 'Kampanyalar' },
  { to: '/isletmeler', label: 'İşletmeler' },
  { to: '/analizler', label: 'Web Sitesi Analizleri' },
  { to: '/tasarimlar', label: 'Tasarımlar' },
  { to: '/mesajlar', label: 'Mesaj Merkezi' },
  { to: '/iletisim-gecmisi', label: 'İletişim Geçmişi' },
  { to: '/ayarlar', label: 'Ayarlar' },
]

export function Layout() {
  const { email, logout } = useAuth()
  const info = useSystemInfo()
  return (
    <div className="flex min-h-full flex-col md:flex-row">
      <aside className="border-b border-line bg-surface md:w-60 md:shrink-0 md:border-b-0 md:border-r">
        <div className="flex items-center justify-between px-4 py-3 md:block">
          <div>
            <p className="text-base font-semibold">Lead Platformu</p>
            <p className="text-xs text-muted">Araştırma ve doğrulama</p>
          </div>
        </div>
        <nav aria-label="Ana menü" className="flex gap-1 overflow-x-auto px-2 pb-2 md:flex-col md:overflow-visible md:pb-4">
          {nav.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.end}
              className={({ isActive }) =>
                `whitespace-nowrap rounded-lg px-3 py-2 ${isActive ? 'bg-accent-soft font-semibold text-accent' : 'text-ink hover:bg-bg'}`
              }
            >
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden border-t border-line px-4 py-3 text-xs text-muted md:block">
          <p className="truncate">{email ?? '…'}</p>
          <button type="button" className="mt-2 text-accent underline" onClick={logout}>Çıkış yap</button>
        </div>
      </aside>

      <main className="min-w-0 flex-1 px-4 py-5 md:px-8">
        <div className="mb-4 flex flex-col gap-2">
          {info.data?.discoveryIsMock && (
            <Notice tone="warn">
              <strong>Mock keşif sağlayıcısı etkin.</strong> Listelenen işletmeler örnek veridir; gerçek müşteri adayı değildir.
            </Notice>
          )}
          {info.data && !info.data.outreachSendingEnabled && (
            <Notice tone="accent">Mesaj gönderimi kapalı (OUTREACH_SENDING_ENABLED=false). Taslak hazırlanır, hiçbir şey gönderilmez.</Notice>
          )}
        </div>
        <Outlet />
        <div className="mt-8 flex justify-between border-t border-line pt-3 text-xs text-muted md:hidden">
          <span>{email}</span>
          <button type="button" className="text-accent underline" onClick={logout}>Çıkış yap</button>
        </div>
      </main>
    </div>
  )
}
