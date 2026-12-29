import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useAuth } from '../auth.jsx'
import { Button, Card } from '../components/ui.jsx'

const fields = [['name', 'Prénom', 'text', 'given-name'], ['email', 'E-mail', 'email', 'email'], ['password', 'Mot de passe', 'password', 'current-password']]

export default function AuthPage({ mode }) {
  const { user, submit } = useAuth()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const register = mode === 'register'

  if (user) return <Navigate to="/" replace />

  const onSubmit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      await submit(mode, Object.fromEntries(new FormData(e.target)))
    } catch (err) {
      setError(err.response?.data?.message || 'Serveur injoignable.')
      setBusy(false)
    }
  }

  return (
    <main className="grid min-h-dvh place-items-center p-4">
      <Card className="w-full max-w-sm">
        <h1 className="mb-4 text-2xl">{register ? 'Créer mon compte' : 'Se connecter à Bloom 22'}</h1>
        <form onSubmit={onSubmit} className="grid gap-3">
          {fields.filter(([n]) => register || n !== 'name').map(([name, label, type, auto]) => (
            <label key={name} className="grid gap-1 font-semibold">
              {label}
              <input name={name} type={type} required minLength={name === 'password' ? 8 : undefined} autoComplete={register && name === 'password' ? 'new-password' : auto} className="rounded-xl border border-line bg-bg px-3 py-2 font-normal" />
            </label>
          ))}
          {error && <p role="alert" className="text-red-600">{error}</p>}
          <Button type="submit" disabled={busy}>{busy ? 'Patiente…' : register ? 'Créer mon compte' : 'Se connecter'}</Button>
        </form>
        <Link to={register ? '/login' : '/register'} className="mt-4 block text-link underline">{register ? 'J’ai déjà un compte' : 'Créer un compte'}</Link>
      </Card>
    </main>
  )
}
