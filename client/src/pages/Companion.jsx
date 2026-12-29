import { useEffect, useState } from 'react'
import { api } from '../auth.jsx'
import { Button, Card } from '../components/ui.jsx'
import Reply from '../components/Reply.jsx'

const prompts = ['Ahki m3aya chwaya', 'Aide-moi à organiser ma journée', 'Motive-moi pour réviser']
const input = 'min-w-0 flex-1 rounded-xl border border-line bg-bg px-3 py-2'
const errorText = (err) => err.response?.data?.message || 'Serveur injoignable.'

export default function Companion() {
  const [messages, setMessages] = useState([])
  const [memories, setMemories] = useState([])
  const [text, setText] = useState('')
  const [memory, setMemory] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    Promise.all([api.get('/ai/messages'), api.get('/ai/memories')])
      .then(([a, b]) => {
        setMessages(a.data.messages)
        setMemories(b.data.memories)
      })
      .catch((err) => setError(errorText(err)))
  }, [])

  const run = async (action) => {
    setError('')
    try {
      await action()
    } catch (err) {
      setError(errorText(err))
    }
  }

  const send = async (e) => {
    e.preventDefault()
    if (!text.trim() || busy) return
    setBusy(true)
    await run(async () => {
      const { data } = await api.post('/ai/messages', { content: text })
      setMessages((list) => [...list, ...data.messages])
      setText('')
    })
    setBusy(false)
  }

  const addMemory = (e) => {
    e.preventDefault()
    if (!memory.trim()) return
    run(async () => {
      const { data } = await api.post('/ai/memories', { content: memory })
      setMemories((list) => [data.memory, ...list])
      setMemory('')
    })
  }

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <Card title="Bloom" className="lg:col-span-2">
        <div className="mb-3 flex max-h-[55vh] flex-col gap-2 overflow-y-auto" aria-live="polite">
          {messages.map((m) => (
<div dir="auto" key={m.id} className={`max-w-[85%] rounded-3xl px-5 py-3 leading-relaxed ${m.role === 'USER' ? 'self-end bg-primary text-on-primary' : 'self-start border border-line bg-soft'}`}>
  {m.role === 'USER' ? m.content : <Reply text={m.content} />}
</div>          ))}
          {busy && <p className="animate-pulse text-muted">Bloom écrit…</p>}
        </div>
        <div className="mb-3 flex flex-wrap gap-2">
          {prompts.map((p) => (
            <button key={p} type="button" onClick={() => setText(p)} className="rounded-full border border-line px-3 py-1 text-sm">{p}</button>
          ))}
        </div>
        {error && <p role="alert" className="mb-2 text-red-600">{error}</p>}
        <form onSubmit={send} className="flex gap-2">
          <input value={text} onChange={(e) => setText(e.target.value)} maxLength={2000} aria-label="Message" placeholder="Ton message…" className={input} />
          <Button type="submit" disabled={busy}>Envoyer</Button>
        </form>
        <button type="button" disabled={busy} className="mt-3 text-sm text-muted underline" onClick={() => run(async () => {
          await api.delete('/ai/messages')
          setMessages([])
        })}>Effacer la discussion</button>
      </Card>

      <Card title="Ce que Bloom retient">
        <p className="mb-3 text-sm text-muted">Seulement ce que tu ajoutes ici.</p>
        <form onSubmit={addMemory} className="mb-3 flex gap-2">
          <input value={memory} onChange={(e) => setMemory(e.target.value)} maxLength={300} aria-label="Nouveau souvenir" className={input} />
          <Button type="submit">Ajouter</Button>
        </form>
        {memories.map((m) => (
          <p key={m.id} className="flex justify-between gap-2 py-1">
            <span>{m.content}</span>
            <button type="button" className="text-sm text-link underline" onClick={() => run(async () => {
              await api.delete(`/ai/memories/${m.id}`)
              setMemories((list) => list.filter((x) => x.id !== m.id))
            })}>Supprimer</button>
          </p>
        ))}
      </Card>
    </div>
  )
}