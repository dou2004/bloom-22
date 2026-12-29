const clean = (text) => text.replaceAll('**', '').replace(/^#+\s*/, '')

export default function Reply({ text }) {
  return text.split('\n').map((line, i) => {
    const raw = line.trim()
    if (!raw) return <span key={i} className="block h-2" />

    if (/^(\*\*.+\*\*:?|#+\s.+)$/.test(raw)) {
      return <span key={i} className="mt-1 block font-display text-lg text-link">{clean(raw)}</span>
    }

    const item = raw.match(/^[-•]\s+(.*)$/)
    if (!item) return <span key={i} className="block">{clean(raw)}</span>

    const timed = clean(item[1]).match(/^(\d{1,2}[:h]\d{2})\s*[–:-]?\s*(.*)$/)
    return (
      <span key={i} className="flex items-start gap-2 py-1">
        {timed ? (
          <span className="shrink-0 rounded-full bg-surface px-2 text-sm font-bold text-link">{timed[1]}</span>
        ) : (
          <span aria-hidden="true" className="text-link">✿</span>
        )}
        <span>{timed ? timed[2] : clean(item[1])}</span>
      </span>
    )
  })
}