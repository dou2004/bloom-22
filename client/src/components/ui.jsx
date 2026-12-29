export function Card({ title, children, className = '' }) {
  return (
    <section className={`rounded-2xl border border-line bg-surface p-5 ${className}`}>
      {title && <h2 className="mb-4 text-lg">{title}</h2>}
      {children}
    </section>
  )
}

export function Button({ className = '', ...props }) {
  return <button type="button" className={`rounded-xl bg-primary px-4 py-2 font-bold text-on-primary transition hover:brightness-105 ${className}`} {...props} />
}

export function ProgressBar({ value, label }) {
  return (
    <div role="progressbar" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} className="h-2 overflow-hidden rounded-full bg-soft">
      <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${value}%` }} />
    </div>
  )
}

export function EmptyState({ title, text }) {
  return (
    <Card className="py-16 text-center">
      <h1 className="text-2xl">{title}</h1>
      <p className="mt-2 text-muted">{text}</p>
    </Card>
  )
}

export function Skeleton({ className = 'h-24' }) {
  return <div aria-hidden="true" className={`animate-pulse rounded-2xl bg-soft ${className}`} />
}