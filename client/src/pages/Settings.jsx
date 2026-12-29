import { useState } from 'react'
import { api, useAuth } from '../auth.jsx'
import { Button, Card } from '../components/ui.jsx'
import { input, message } from '../data.jsx'

export default function Settings() {
  const { user } = useAuth()
  const [status, setStatus] = useState('')
  const submit = (action) => async (e) => {
    e.preventDefault()
    const form = e.target
    try {
      await action(Object.fromEntries(new FormData(form)))
      form.reset()
      setStatus('Enregistré.')
    } catch (err) {
      setStatus(message(err))
    }
  }
  return (
    <div className="grid max-w-md gap-4">
      <p role="status">{status}</p>
      <Card title="Prénom">
        <form className="grid gap-2" onSubmit={submit(async (d) => { await api.patch('/users/name', d); window.location.reload() })}>
          <input name="name" defaultValue={user.name} required minLength={2} aria-label="Prénom" className={input} />
          <Button type="submit">Enregistrer</Button>
        </form>
      </Card>
      <Card title="Mot de passe">
        <form className="grid gap-2" onSubmit={submit((d) => api.patch('/users/password', d))}>
          <input name="current" type="password" required placeholder="Actuel" aria-label="Mot de passe actuel" className={input} />
          <input name="next" type="password" required minLength={8} placeholder="Nouveau" aria-label="Nouveau mot de passe" className={input} />
          <Button type="submit">Changer</Button>
        </form>
      </Card>
      <Card title="Supprimer mon compte">
        <p className="mb-2 text-sm text-muted">Suppression définitive de toutes tes données.</p>
        <form className="grid gap-2" onSubmit={submit(async (d) => { await api.delete('/users', { data: d }); window.location.assign('/login') })}>
          <input name="current" type="password" required placeholder="Mot de passe" aria-label="Mot de passe" className={input} />
          <Button type="submit">Supprimer définitivement</Button>
        </form>
      </Card>
    </div>
  )
}
