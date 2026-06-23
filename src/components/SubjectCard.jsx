import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import Card from './Card.jsx'

export default function SubjectCard({ subject, branchCode }) {
  const circumference = 2 * Math.PI * 16
  const offset = circumference - (subject.progress / 100) * circumference

  return (
    <Link to={`/branch/${branchCode}/subject/${subject.id}`}>
      <Card className="group flex items-center gap-4 p-4 hover:-translate-y-0.5 hover:border-circuit-400">
        <div className="grid h-11 w-11 flex-shrink-0 place-items-center rounded-xl bg-circuit-500/10 text-circuit-600 dark:text-circuit-400">
          <Icon name={subject.icon} size={20} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate font-display text-sm font-semibold text-ink-900 dark:text-white">{subject.name}</p>
          <p className="text-xs text-slate-400">{subject.progress}% complete</p>
        </div>
        <svg width="40" height="40" className="flex-shrink-0 -rotate-90">
          <circle cx="20" cy="20" r="16" fill="none" stroke="currentColor" strokeWidth="4" className="text-slate-100 dark:text-ink-700" />
          <circle
            cx="20" cy="20" r="16" fill="none" stroke="#14B8A6" strokeWidth="4" strokeLinecap="round"
            strokeDasharray={circumference} strokeDashoffset={offset}
            className="transition-all duration-700"
          />
        </svg>
      </Card>
    </Link>
  )
}
