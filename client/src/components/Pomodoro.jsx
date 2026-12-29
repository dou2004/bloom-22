import { useEffect, useState } from 'react'
import { Button, Card } from './ui.jsx'

const durations = { work: 25 * 60, pause: 5 * 60 }

export default function Pomodoro() {
  const [mode, setMode] = useState('work')
  const [left, setLeft] = useState(durations.work)
  const [end, setEnd] = useState(null)

  useEffect(() => {
    if (!end) return
    const timer = setInterval(() => {
      const rest = Math.max(0, Math.round((end - Date.now()) / 1000))
      if (rest > 0) return setLeft(rest)
      const next = mode === 'work' ? 'pause' : 'work'
      setMode(next)
      setLeft(durations[next])
      setEnd(null)
    }, 250)
    return () => clearInterval(timer)
  }, [end, mode])

  const reset = () => {
    setEnd(null)
    setMode('work')
    setLeft(durations.work)
  }
  const time = `${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`

  return (
    <Card title="Pomodoro" className="text-center">
      <p className="text-muted">{mode === 'work' ? 'Concentration' : 'Pause bien méritée'}</p>
      <p role="timer" className="my-2 font-display text-5xl">{time}</p>
      <div className="flex justify-center gap-3">
        <Button onClick={() => setEnd(end ? null : Date.now() + left * 1000)}>{end ? 'Pause' : 'Démarrer'}</Button>
        <button type="button" className="text-link underline" onClick={reset}>Réinitialiser</button>
      </div>
    </Card>
  )
}
