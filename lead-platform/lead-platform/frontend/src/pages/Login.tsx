import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Navigate } from 'react-router-dom'
import { z } from 'zod'
import { errorText } from '../api/client'
import { useAuth } from '../auth/AuthContext'
import { Field, Notice } from '../components/ui'

const schema = z.object({
  // admin@local gibi yerel adresler de geçerli; ayrıntılı doğrulama backend'de.
  email: z.string().min(1, 'E-posta zorunlu.').regex(/^[^\s@]+@[^\s@]+$/, 'Geçerli bir e-posta girin.'),
  password: z.string().min(1, 'Parola zorunlu.'),
})
type Form = z.infer<typeof schema>

export function Login() {
  const { authenticated, login } = useAuth()
  const [error, setError] = useState<string | null>(null)
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Form>({ resolver: zodResolver(schema) })

  if (authenticated) return <Navigate to="/" replace />

  const onSubmit = handleSubmit(async (v) => {
    setError(null)
    try {
      await login(v.email, v.password)
    } catch (e) {
      setError(errorText(e))
    }
  })

  return (
    <div className="flex min-h-full items-center justify-center p-4">
      <form onSubmit={onSubmit} noValidate className="w-full max-w-sm space-y-4 rounded-xl border border-line bg-surface p-6" aria-labelledby="login-title">
        <div>
          <h1 id="login-title" className="text-xl font-semibold">Lead Platformu</h1>
          <p className="text-muted">Yönetici girişi</p>
        </div>
        {error && <Notice tone="bad">{error}</Notice>}
        <Field label="E-posta" htmlFor="email" error={errors.email?.message}>
          <input id="email" type="email" autoComplete="username" className="input" {...register('email')} />
        </Field>
        <Field label="Parola" htmlFor="password" error={errors.password?.message}>
          <input id="password" type="password" autoComplete="current-password" className="input" {...register('password')} />
        </Field>
        <button type="submit" className="btn btn-primary w-full justify-center" disabled={isSubmitting}>
          {isSubmitting ? 'Giriş yapılıyor…' : 'Giriş yap'}
        </button>
      </form>
    </div>
  )
}
