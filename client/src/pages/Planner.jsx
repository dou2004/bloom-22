import { useState } from 'react'
import { api } from '../auth.jsx'
import Pomodoro from '../components/Pomodoro.jsx'
import { Button, Card } from '../components/ui.jsx'
import { Err, input, useData, ymd } from '../data.jsx'

export default function Planner() {
  const { items, error, run } = useData('/tasks')
  const [editing, setEditing] = useState(null)
  const values = (form) => Object.fromEntries(new FormData(form))
  const due = (t) => (t.dueDate ? t.dueDate.slice(0, 10) : '')

  const add = async (e) => {
    e.preventDefault()
    const form = e.target
    if (await run(() => api.post('/tasks', values(form)))) form.reset()
  }
  const save = async (e) => {
    e.preventDefault()
    const { title, dueDate } = values(e.target)
    if (await run(() => api.patch(`/tasks/${editing}`, { title, dueDate: dueDate || null }))) setEditing(null)
  }

  const today = ymd()
  const groups = {
    'En retard': items.filter((t) => !t.done && due(t) && due(t) < today),
    'Aujourd’hui': items.filter((t) => !t.done && due(t) === today),
    'À venir': items.filter((t) => !t.done && due(t) > today).sort((a, b) => due(a).localeCompare(due(b))),
    'Sans date': items.filter((t) => !t.done && !due(t)),
    'Terminées': items.filter((t) => t.done),
  }

  return (
    <div className="grid gap-4">
      <Pomodoro />
      <Card title="Planning">
        <form onSubmit={add} className="flex flex-wrap gap-2">
          <input name="title" required maxLength={150} placeholder="Nouvelle tâche…" aria-label="Titre" className={`${input} flex-1`} />
          <input name="dueDate" type="date" required defaultValue={today} aria-label="Date" className={input} />
          <Button type="submit">Ajouter</Button>
        </form>
        <Err text={error} />
      </Card>
      {Object.entries(groups).filter(([, list]) => list.length).map(([name, list]) => (
        <Card key={name} title={name}>
          {list.map((t) =>
            editing === t.id ? (
              <form key={t.id} onSubmit={save} className="flex flex-wrap gap-2 py-2">
                <input name="title" defaultValue={t.title} required maxLength={150} aria-label="Titre" className={`${input} flex-1`} />
                <input name="dueDate" type="date" defaultValue={due(t)} aria-label="Date" className={input} />
                <Button type="submit">Enregistrer</Button>
                <button type="button" className="text-link underline" onClick={() => setEditing(null)}>Annuler</button>
              </form>
            ) : (
              <div key={t.id} className="flex justify-between gap-3 py-2">
                <label className="flex gap-3">
                  <input type="checkbox" checked={t.done} onChange={() => run(() => api.patch(`/tasks/${t.id}`, { done: !t.done }))} />
                  <span>{t.title} <span className="text-sm text-muted">{due(t)}</span></span>
                </label>
                <span className="flex gap-3 text-sm">
                  <button type="button" className="text-link underline" onClick={() => setEditing(t.id)}>Modifier</button>
                  <button type="button" className="text-link underline" onClick={() => run(() => api.delete(`/tasks/${t.id}`))}>Supprimer</button>
                </span>
              </div>
            ),
          )}
        </Card>
      ))}
    </div>
  )
}