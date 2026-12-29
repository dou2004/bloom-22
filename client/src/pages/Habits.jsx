import { api } from '../auth.jsx'
import { Button, Card } from '../components/ui.jsx'
import { Err, input, lastDays, useData, ymd } from '../data.jsx'

// Jours consécutifs ; la journée en cours ne casse pas la série
function streak(logs) {
  const days = new Set(logs.map((l) => l.date.slice(0, 10)))
  const d = new Date()
  if (!days.has(ymd(d))) d.setDate(d.getDate() - 1)
  let count = 0
  while (days.has(ymd(d))) {
    count++
    d.setDate(d.getDate() - 1)
  }
  return count
}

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
          <p className="mb-2 text-sm font-bold text-link">🔥 {streak(h.logs)} jour(s) de suite</p>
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
