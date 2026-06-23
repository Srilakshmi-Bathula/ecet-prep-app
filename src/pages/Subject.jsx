import { useParams, Link, Navigate } from 'react-router-dom'
import { ArrowRight, ChevronLeft } from 'lucide-react'
import Card from '../components/Card.jsx'
import Icon from '../components/Icon.jsx'
import { branches, subjectsByBranch } from '../data/branches.js'
import { subjectModules } from '../data/content.js'

const tintMap = {
  circuit: 'bg-circuit-500/10 text-circuit-600 dark:text-circuit-400',
  amber: 'bg-amber-400/10 text-amber-500',
  coral: 'bg-coral-500/10 text-coral-500',
  indigo: 'bg-indigo-500/10 text-indigo-500',
}

export default function Subject() {
  const { branchCode, subjectId } = useParams()
  const branch = branches.find(b => b.code === branchCode)
  const subjectSet = subjectsByBranch[branchCode]
  const subject = subjectSet && [...subjectSet.common, ...subjectSet.core].find(s => s.id === subjectId)

  if (!branch || !subject) return <Navigate to={`/branch/${branchCode}`} replace />

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
      <Link to={`/branch/${branchCode}`} className="inline-flex items-center gap-1 text-sm font-medium text-slate-500 hover:text-circuit-600 dark:text-slate-400">
        <ChevronLeft size={16} /> Back to {branch.code} dashboard
      </Link>

      <div className="mt-5 flex flex-wrap items-center gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-card dark:border-ink-700 dark:bg-ink-900">
        <div className="grid h-14 w-14 place-items-center rounded-2xl bg-circuit-500/10 text-circuit-600 dark:text-circuit-400">
          <Icon name={subject.icon} size={26} />
        </div>
        <div className="flex-1">
          <h1 className="font-display text-2xl font-bold text-ink-900 dark:text-white">{subject.name}</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">{branch.code} · Subject progress: {subject.progress}%</p>
        </div>
        <div className="h-2.5 w-full max-w-[140px] overflow-hidden rounded-full bg-slate-100 dark:bg-ink-700">
          <div className="h-full rounded-full bg-circuit-500" style={{ width: `${subject.progress}%` }} />
        </div>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {subjectModules.map((m, i) => {
          const isTest = m.id === 'practice' || m.id === 'grand'
          const to = isTest
            ? `/branch/${branchCode}/subject/${subjectId}/test/${m.id}`
            : `/branch/${branchCode}/subject/${subjectId}#${m.id}`
          return (
            <Link key={m.id} to={to}>
              <Card className="group h-full animate-fadeUp p-6" style={{ animationDelay: `${i * 50}ms` }}>
                <div className={`grid h-11 w-11 place-items-center rounded-xl ${tintMap[m.tint]}`}>
                  <Icon name={m.icon} size={20} />
                </div>
                <h3 className="mt-4 font-display text-base font-semibold text-ink-900 dark:text-white">{m.label}</h3>
                <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">{m.desc}</p>
                <span className="mt-4 flex items-center gap-1 text-xs font-semibold text-circuit-600 dark:text-circuit-400">
                  Open <ArrowRight size={12} className="transition group-hover:translate-x-1" />
                </span>
              </Card>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
