import { api } from '../auth.jsx'
import { Button, Card, ProgressBar } from '../components/ui.jsx'
import { Err, input, useData } from '../data.jsx'

export default function Goals() {
  const { items, error, run } = useData('/goals')
  const add = async (e) => {
    e.preventDefault()
    const form = e.target
    if (await run(() => api.post('/goals', Object.fromEntries(new FormData(form))))) form.reset()
  }
  return (
    <div className="grid gap-4">
      <Card title="Mes objectifs">
        <form onSubmit={add} className="flex flex-wrap gap-2">
          <input name="title" required maxLength={150} placeholder="Nouvel objectif…" aria-label="Titre" className={`${input} flex-1`} />
          <select name="category" aria-label="Catégorie" className={input}>
            <option value="personal">Personnel</option>
            <option value="professional">Professionnel</option>
          </select>
          <Button type="submit">Ajouter</Button>
        </form>
        <Err text={error} />
      </Card>
      {items.map((g) => (
        <Card key={g.id} title={g.title}>
          <p className="mb-2 text-muted">{g.category === 'personal' ? 'Personnel' : 'Professionnel'} : {g.progress}%</p>
          <ProgressBar value={g.progress} label={g.title} />
          <div className="mt-3 flex gap-3">
            {[-10, 10].map((n) => (
              <Button key={n} onClick={() => run(() => api.patch(`/goals/${g.id}`, { progress: Math.min(100, Math.max(0, g.progress + n)) }))}>{n > 0 ? '+10%' : '-10%'}</Button>
            ))}
            <button type="button" className="text-link underline" onClick={() => run(() => api.delete(`/goals/${g.id}`))}>Supprimer</button>
          </div>
        </Card>
      ))}
    </div>
  )
}
