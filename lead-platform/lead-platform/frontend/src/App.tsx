import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Suspense, lazy, useState } from 'react'
import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { ApiError } from './api/client'
import { AuthProvider, useAuth } from './auth/AuthContext'
import { Layout } from './components/Layout'
import { Spinner } from './components/ui'
import { BusinessDetailPage } from './pages/BusinessDetail'
import { BusinessList } from './pages/Businesses'
import { CampaignDetail, CampaignList, CampaignWizard } from './pages/Campaigns'
import { AnalysisList, TemplatesPage } from './pages/Catalog'
import { Login } from './pages/Login'
import { MessageCenter, OutreachHistory } from './pages/Messages'
import { SettingsPage } from './pages/Settings'

// Grafik kütüphanesi (recharts) yalnızca Dashboard açılınca yüklenir.
const Dashboard = lazy(() => import('./pages/Dashboard').then((m) => ({ default: m.Dashboard })))

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 5_000,
        refetchOnWindowFocus: false,
        // Yetki/doğrulama hatalarını tekrar deneme; geçici ağ hatalarını bir kez dene.
        retry: (count, err) => !(err instanceof ApiError && err.status >= 400 && err.status < 500) && count < 1,
      },
    },
  })
}

function Protected() {
  const { authenticated } = useAuth()
  return authenticated ? <Outlet /> : <Navigate to="/giris" replace />
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/giris" element={<Login />} />
      <Route element={<Protected />}>
        <Route element={<Layout />}>
          <Route index element={<Suspense fallback={<Spinner />}><Dashboard /></Suspense>} />
          <Route path="kampanyalar" element={<CampaignList />} />
          <Route path="kampanyalar/yeni" element={<CampaignWizard />} />
          <Route path="kampanyalar/:id" element={<CampaignDetail />} />
          <Route path="isletmeler" element={<BusinessList />} />
          <Route path="isletmeler/:id" element={<BusinessDetailPage />} />
          <Route path="analizler" element={<AnalysisList />} />
          <Route path="tasarimlar" element={<TemplatesPage />} />
          <Route path="mesajlar" element={<MessageCenter />} />
          <Route path="iletisim-gecmisi" element={<OutreachHistory />} />
          <Route path="ayarlar" element={<SettingsPage />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  const [client] = useState(createQueryClient)
  return (
    <QueryClientProvider client={client}>
      <BrowserRouter>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </BrowserRouter>
    </QueryClientProvider>
  )
}
