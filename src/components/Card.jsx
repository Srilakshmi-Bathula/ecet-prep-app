export default function Card({ children, className = '', as: Tag = 'div', ...rest }) {
  return (
    <Tag
      className={`rounded-2xl border border-slate-200/80 bg-white shadow-card transition dark:border-ink-700 dark:bg-ink-900 dark:shadow-cardDark ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  )
}
