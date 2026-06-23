export default function SectionHeading({ eyebrow, title, subtitle, center = false }) {
  return (
    <div className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && (
        <span className="text-xs font-bold uppercase tracking-widest text-circuit-600 dark:text-circuit-400">
          {eyebrow}
        </span>
      )}
      <h2 className="mt-2 font-display text-2xl font-bold text-ink-900 dark:text-white sm:text-3xl">
        {title}
      </h2>
      {subtitle && <p className="mt-3 text-slate-500 dark:text-slate-400">{subtitle}</p>}
    </div>
  )
}
