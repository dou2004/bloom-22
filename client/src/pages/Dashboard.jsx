import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react'
import { api, useAuth } from '../auth.jsx'
import { Button, Card, ProgressBar } from '../components/ui.jsx'
import { Err, input, lastDays, useData, ymd } from '../data.jsx'

const stages = [[0, 'Graine'], [5, 'Pousse'], [15, 'Jeune plante'], [30, 'Bourgeon'], [60, 'En fleur']]
const gradient = 'bg-linear-to-r from-primary to-secondary text-on-primary'

function Plant({ level }) {
  return (
    <svg viewBox="0 0 120 120" className="mx-auto h-44" role="img" aria-label={`Plante : ${stages[level][1]}`}>
      <circle cx="60" cy="58" r="52" className="fill-soft" />
      {level > 0 && <path d={`M60 90V${88 - level * 14}`} stroke="#5f9e78" strokeWidth="4" strokeLinecap="round" />}
      {Array.from({ length: level }, (_, i) => (
        <ellipse key={i} cx={i % 2 ? 70 : 50} cy={78 - i * 13} rx="12" ry="6" fill="#86c29c" transform={`rotate(${i % 2 ? -28 : 28} ${i % 2 ? 70 : 50} ${78 - i * 13})`} />
      ))}
      {level === 4 && [0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx="60" cy="22" rx="6" ry="10" fill="#f4a7c3" transform={`rotate(${a} 60 32)`} />)}
      {level >= 3 && <circle cx="60" cy="32" r="6" fill={level === 4 ? '#ffd76a' : '#f4a7c3'} />}
      {level === 0 && <ellipse cx="60" cy="86" rx="7" ry="9" fill="#a9805e" />}
      <path d="M38 90h44l-7 24H45z" fill="#a78bfa" />
    </svg>
  )
}

function Calendar({ tasks, onToggle }) {
  const [offset, setOffset] = useState(0)
  const [selected, setSelected] = useState(ymd())
  const now = new Date()
  const first = new Date(now.getFullYear(), now.getMonth() + offset, 1)
  const count = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate()
  const planned = new Set(tasks.filter((t) => t.dueDate).map((t) => t.dueDate.slice(0, 10)))
  const dayTasks = tasks.filter((t) => !t.done && t.dueDate?.slice(0, 10) === selected)
  return (
    <Card>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg first-letter:uppercase">{first.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}</h2>
        <span className="flex gap-2 text-link">
          <button type="button" aria-label="Mois précédent" onClick={() => setOffset(offset - 1)}><ChevronLeft size={20} /></button>
          <button type="button" aria-label="Mois suivant" onClick={() => setOffset(offset + 1)}><ChevronRight size={20} /></button>
        </span>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-sm">
        {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, i) => <b key={i}>{d}</b>)}
        {Array.from({ length: (first.getDay() + 6) % 7 }, (_, i) => <span key={`vide${i}`} />)}
        {Array.from({ length: count }, (_, i) => {
          const date = ymd(new Date(first.getFullYear(), first.getMonth(), i + 1))
          const style = date === selected ? 'bg-primary text-on-primary' : planned.has(date) ? 'bg-soft font-bold' : 'text-muted'
          return (
            <button key={date} type="button" aria-pressed={date === selected} onClick={() => setSelected(date)} className={`rounded-full py-1 ${style} ${date === ymd() ? 'ring-2 ring-link' : ''}`}>
              {i + 1}
            </button>
          )
        })}
      </div>
      <div className="mt-4 border-t border-line pt-3">
        <p className="font-bold first-letter:uppercase">{new Date(`${selected}T12:00`).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
        {dayTasks.map((t) => (
          <label key={t.id} className="flex gap-3 py-1">
            <input type="checkbox" checked={false} onChange={() => onToggle(t)} /> {t.title}
          </label>
        ))}
        {!dayTasks.length && <p className="text-muted">Aucune tâche à faire ce jour-là.</p>}
      </div>
    </Card>
  )
}

export default function Dashboard() {
  const { user } = useAuth()
  const tasks = useData('/tasks')
  const goals = useData('/goals')
  const habits = useData('/habits')
  const [search, setSearch] = useState('')
  const [title, setTitle] = useState('')

  const today = ymd()
  const done = tasks.items.filter((t) => t.done)
  const todo = tasks.items.filter((t) => (t.done ? ymd(t.updatedAt) === today : !t.dueDate || t.dueDate.slice(0, 10) <= today))
  const habitDone = habits.items.filter((h) => h.logs.some((l) => l.date.startsWith(today))).length
  const total = todo.length + habits.items.length
  const progress = total ? Math.round(((todo.filter((t) => t.done).length + habitDone) / total) * 100) : 0
  const points = done.length + habits.items.reduce((s, h) => s + h.logs.length, 0)
  const level = stages.findLastIndex(([min]) => points >= min)
  const next = stages[level + 1]
  const days = lastDays(14)
  const countOn = (d) => done.filter((t) => ymd(t.updatedAt) === d).length
  const week = days.slice(7).map((d, i) => ({ jour: new Date(`${d}T12:00`).toLocaleDateString('fr-FR', { weekday: 'short' }), actuelle: countOn(d), précédente: countOn(days[i]) }))
  const shown = todo.filter((t) => !t.done && t.title.toLowerCase().includes(search.toLowerCase()))
  const recent = [...done].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, 4)

  const add = async (e) => {
    e.preventDefault()
    if (await tasks.run(() => api.post('/tasks', { title, dueDate: today }))) setTitle('')
  }

  return (
    <div className="grid gap-5 xl:grid-cols-3">
      <header className="flex flex-wrap items-center gap-3 xl:col-span-3">
        <div className="mr-auto">
          <h1 className="text-3xl">3aslema, {user.name} !</h1>
          <p className="text-muted">Contente de te revoir.</p>
        </div>
        <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Chercher une tâche" aria-label="Chercher une tâche" className={input} />
        <form onSubmit={add} className="flex gap-2">
          <input value={title} onChange={(e) => setTitle(e.target.value)} required maxLength={150} placeholder="Nouvelle tâche" aria-label="Nouvelle tâche" className={input} />
          <Button type="submit" aria-label="Ajouter"><Plus size={20} /></Button>
        </form>
        <Err text={tasks.error || goals.error || habits.error} />
      </header>

      <Card title="Tâches du jour">
        {shown.map((t) => (
          <label key={t.id} className="flex gap-3 py-2">
            <input type="checkbox" checked={t.done} onChange={() => tasks.run(() => api.patch(`/tasks/${t.id}`, { done: !t.done }))} />
            <span>{t.title}</span>
          </label>
        ))}
        {!shown.length && <p className="text-muted">Aucune tâche à afficher.</p>}
      </Card>
      <div className="grid gap-4">
        {[[done.length, 'tâches terminées', '/planner'], [goals.items.filter((g) => g.progress < 100).length, 'objectifs actifs', '/goals']].map(([n, label, to]) => (
          <Link key={to} to={to} className={`flex flex-col justify-center rounded-2xl p-5 ${gradient}`}>
            <b className="text-4xl">{n}</b> {label}
          </Link>
        ))}
      </div>
      <Card title="Ton jardin" className="text-center">
        <Plant level={level} />
        <p className="font-bold">{stages[level][1]}, {progress}% aujourd’hui</p>
        <ProgressBar value={next ? Math.round((points / next[0]) * 100) : 100} label="Croissance" />
        <p className="mt-2 text-sm text-muted">{next ? `Encore ${next[0] - points} actions avant « ${next[1]} »` : 'Ta plante est en fleur.'}</p>
      </Card>

      <Card title="Cette semaine et la précédente" className="xl:col-span-2">
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={week}>
            <XAxis dataKey="jour" stroke="var(--muted)" />
            <YAxis width={28} allowDecimals={false} stroke="var(--muted)" />
            <Tooltip />
            <Area type="monotone" dataKey="précédente" stroke="#f4a7c3" fill="#f4a7c3" fillOpacity={0.25} />
            <Area type="monotone" dataKey="actuelle" stroke="#a78bfa" fill="#a78bfa" fillOpacity={0.45} />
          </AreaChart>
        </ResponsiveContainer>
      </Card>
      <Calendar tasks={tasks.items} onToggle={(t) => tasks.run(() => api.patch(`/tasks/${t.id}`, { done: true }))} />

      <Card title="Activités récentes" className="xl:col-span-2">
        {recent.map((t) => (
          <p key={t.id} className="flex justify-between gap-3 py-2">
            <span>{t.title}</span>
            <span className="text-muted">{new Date(t.updatedAt).toLocaleDateString('fr-FR')}</span>
          </p>
        ))}
        {!recent.length && <p className="text-muted">Termine une tâche pour la voir ici.</p>}
      </Card>
      <Card title="Bloom">
        <p className="mb-4">Chnahwelek lyoum ? Envie d’en parler ?</p>
        <Link to="/companion" className="font-bold text-link underline">Ouvrir le chat</Link>
      </Card>
    </div>
  )
}