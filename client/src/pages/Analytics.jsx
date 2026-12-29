import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Card } from '../components/ui.jsx'
import { Err, lastDays, useData, ymd } from '../data.jsx'

function Chart({ title, data, max }) {
  return (
    <Card title={title}>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data}>
          <XAxis dataKey="jour" stroke="var(--muted)" />
          <YAxis width={28} domain={[0, max || 'auto']} allowDecimals={false} stroke="var(--muted)" />
          <Tooltip cursor={false} />
          <Bar dataKey="valeur" fill="#a78bfa" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  )
}

export default function Analytics() {
  const tasks = useData('/tasks')
  const journal = useData('/journal')
  const habits = useData('/habits')
  const series = (value) => lastDays(7).map((d) => ({ jour: d.slice(8), valeur: value(d) }))
  return (
    <div className="grid gap-4">
      <Err text={tasks.error || journal.error || habits.error} />
      <Chart title="Tâches terminées (7 jours)" data={series((d) => tasks.items.filter((t) => t.done && ymd(t.updatedAt) === d).length)} />
      <Chart title="Habitudes réalisées" data={series((d) => habits.items.filter((h) => h.logs.some((l) => l.date.startsWith(d))).length)} />
      <Chart title="Humeur moyenne sur 5 (0 : aucune entrée)" max={5} data={series((d) => {
        const list = journal.items.filter((x) => ymd(x.createdAt) === d)
        return list.length ? Math.round((list.reduce((s, x) => s + x.mood, 0) / list.length) * 10) / 10 : 0
      })} />
    </div>
  )
}
