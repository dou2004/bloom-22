import { api } from '../auth.jsx'
import { Button, Card } from '../components/ui.jsx'
import { Err, input, lastDays, useData } from '../data.jsx'

export default function Habits() {
  const { items, error, run } = useData('/habits')
  const add = async (e) => {
    e.preventDefault()
    const form = e.target
    if (await run(() => api.post('/habits', Object.fromEntries(new FormData(form))))) form.reset()
  }
  return (
    <div className="grid gap-4">
      <Card title="Mes habitudes">
        <form onSubmit={add} className="flex gap-2">
          <input name="title" required maxLength={100} placeholder="Nouvelle habitude…" aria-label="Titre" className={`${input} flex-1`} />
          <Button type="submit">Ajouter</Button>
        </form>
        <Err text={error} />
      </Card>
      {items.map((h) => (
        <Card key={h.id} title={h.title}>
          <div className="flex flex-wrap gap-2">
            {lastDays(7).map((date) => {
              const done = h.logs.some((l) => l.date.startsWith(date))
              return (
                <button key={date} type="button" aria-pressed={done} onClick={() => run(() => api.post(`/habits/${h.id}/toggle`, { date }))} className={`rounded-xl px-3 py-2 ${done ? 'bg-primary text-on-primary' : 'bg-soft'}`}>{date.slice(8)}/{date.slice(5, 7)}</button>
              )
            })}
          </div>
          <button type="button" className="mt-3 text-sm text-link underline" onClick={() => run(() => api.delete(`/habits/${h.id}`))}>Supprimer</button>
        </Card>
      ))}
    </div>
  )
}
