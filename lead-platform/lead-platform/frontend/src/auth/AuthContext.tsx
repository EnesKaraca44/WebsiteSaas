import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { api, getToken, setToken, setUnauthorizedHandler } from '../api/client'

interface AuthState {
  authenticated: boolean
  email: string | null
  login: (email: string, password: string) => Promise<void>
  logout: () => void
}

const Ctx = createContext<AuthState | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setTokenState] = useState<string | null>(() => getToken())
  const [email, setEmail] = useState<string | null>(null)

  const logout = useCallback(() => {
    setToken(null)
    setTokenState(null)
    setEmail(null)
  }, [])

  useEffect(() => {
    setUnauthorizedHandler(logout)
    return () => setUnauthorizedHandler(null)
  }, [logout])

  useEffect(() => {
    if (!token) return
    api<{ email: string }>('/api/v1/auth/me').then((m) => setEmail(m.email)).catch(() => undefined)
  }, [token])

  const login = useCallback(async (mail: string, password: string) => {
    const r = await api<{ token: string; email: string }>('/api/v1/auth/login', { method: 'POST', body: { email: mail, password } })
    setToken(r.token)
    setTokenState(r.token)
    setEmail(r.email)
  }, [])

  const value = useMemo(() => ({ authenticated: !!token, email, login, logout }), [token, email, login, logout])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useAuth(): AuthState {
  const v = useContext(Ctx)
  if (!v) throw new Error('useAuth yalnızca AuthProvider içinde kullanılabilir.')
  return v
}
