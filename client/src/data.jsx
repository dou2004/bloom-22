import { useCallback, useEffect, useState } from 'react'
import { api } from './auth.jsx'

export const input = 'min-w-0 rounded-xl border border-line bg-bg px-3 py-2'
export const moods = ['😔', '😕', '😐', '🙂', '😄']
export const ymd = (d = new Date()) => new Date(d).toLocaleDateString('en-CA')
export const lastDays = (n) => Array.from({ length: n }, (_, i) => {
  const d = new Date()
  d.setDate(d.getDate() - n + 1 + i)
  return ymd(d)
})
export const message = (err) => err.response?.data?.message || 'Serveur injoignable.'

// Charge une liste, puis la recharge après chaque action
export function useData(url) {
  const [items, setItems] = useState([])
  const [error, setError] = useState('')
  const load = useCallback(async () => setItems((await api.get(url)).data.items), [url])
  useEffect(() => {
    load().catch((e) => setError(message(e)))
  }, [load])
  const run = async (action) => {
    setError('')
    try {
      await action()
      await load()
      return true
    } catch (e) {
      setError(message(e))
      return false
    }
  }
  return { items, error, run }
}

export const Err = ({ text }) => text && <p role="alert" className="text-red-600">{text}</p>
