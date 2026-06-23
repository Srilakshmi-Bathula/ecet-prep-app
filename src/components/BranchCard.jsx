import { Link } from 'react-router-dom'
import { ArrowRight, Users } from 'lucide-react'
import Icon from './Icon.jsx'
import Card from './Card.jsx'

export default function BranchCard({ branch, index = 0 }) {
  return (
    <Link to={`/branch/${branch.code}`} className="group block">
      <Card
        className="relative animate-fadeUp overflow-hidden p-6 hover:-translate-y-1 hover:shadow-lg"
        style={{ animationDelay: `${index * 60}ms` }}
      >
        <div
          className="absolute -right-8 -top-8 h-28 w-28 rounded-full opacity-10 transition group-hover:opacity-20"
          style={{ background: branch.color }}
        />
        <div
          className="grid h-12 w-12 place-items-center rounded-xl text-white shadow-card"
          style={{ background: branch.color }}
        >
          <Icon name={branch.icon} size={22} />
        </div>

        <h3 className="mt-4 font-display text-lg font-bold text-ink-900 dark:text-white">{branch.code}</h3>
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{branch.name}</p>
        <p className="mt-2 text-sm italic text-slate-400 dark:text-slate-500">"{branch.tagline}"</p>

        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500 dark:border-ink-700 dark:text-slate-400">
          <span className="flex items-center gap-1.5"><Users size={13} /> {branch.students} students</span>
          <span className="flex items-center gap-1 font-semibold text-circuit-600 dark:text-circuit-400">
            Explore <ArrowRight size={13} className="transition group-hover:translate-x-1" />
          </span>
        </div>
      </Card>
    </Link>
  )
}
