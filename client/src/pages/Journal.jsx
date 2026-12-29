import { useState } from 'react'
import { api } from '../auth.jsx'
import { Button, Card } from '../components/ui.jsx'
import { Err, input, moods, useData } from '../data.jsx'

export default function Journal() {
  const { items, error, run } = useData('/journal')
  const [content, setContent] = useState('')
  const [mood, setMood] = useState(3)
  const add = async (e) => {
    e.preventDefault()
    if (await run(() => api.post('/journal', { content, mood }))) setContent('')
  }
  return (
    <div className="grid gap-4">
      <Card title="Comment tu te sens ?">
        <form onSubmit={add} className="grid gap-3">
          <div className="flex gap-2">
            {moods.map((m, i) => (
              <button key={m} type="button" onClick={() => setMood(i + 1)} aria-pressed={mood === i + 1} aria-label={`Humeur ${i + 1} sur 5`} className={`rounded-xl p-2 text-2xl ${mood === i + 1 ? 'bg-soft' : ''}`}>{m}</button>
            ))}
          </div>
          <textarea dir="auto" rows={5} required maxLength={5000} value={content} onChange={(e) => setContent(e.target.value)} aria-label="Entrée" placeholder="Raconte ta journée…" className={input} />
          <Button type="submit">Enregistrer</Button>
          <Err text={error} />
        </form>
      </Card>
      {[...items].reverse().map((x) => (
        <Card key={x.id}>
          <p className="text-sm text-muted">{moods[x.mood - 1]} {new Date(x.createdAt).toLocaleString('fr-FR')}</p>
          <p dir="auto" className="my-2 whitespace-pre-wrap">{x.content}</p>
          <button type="button" className="text-sm text-link underline" onClick={() => run(() => api.delete(`/journal/${x.id}`))}>Supprimer</button>
        </Card>
      ))}
    </div>
  )
}
