import { useParams, Link, Navigate } from 'react-router-dom'
import { Flame, Brain, Trophy, MapPin, ArrowRight } from 'lucide-react'
import SubjectCard from '../components/SubjectCard.jsx'
import Card from '../components/Card.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import Icon from '../components/Icon.jsx'
import { branches, subjectsByBranch } from '../data/branches.js'
import { weakTopics } from '../data/content.js'

export default function BranchDashboard() {
  const { branchCode } = useParams()
  const branch = branches.find(b => b.code === branchCode)
  const subjects = subjectsByBranch[branchCode]

  if (!branch || !subjects) return <Navigate to="/branches" replace />

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
      {/* Header */}
      <div className="flex flex-wrap items-center gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-card dark:border-ink-700 dark:bg-ink-900">
        <div className="grid h-14 w-14 place-items-center rounded-2xl text-white" style={{ background: branch.color }}>
          <Icon name={branch.icon} size={26} />
        </div>
        <div className="flex-1">
          <h1 className="font-display text-2xl font-bold text-ink-900 dark:text-white">{branch.name} Dashboard</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">{branch.code} · C23 Regulation · {subjects.common.length + subjects.core.length} subjects</p>
        </div>
        <div className="flex items-center gap-2 rounded-full bg-amber-400/10 px-4 py-2 text-sm font-semibold text-amber-500">
          <Flame size={15} className="fill-amber-500" /> 14 day streak
        </div>
      </div>

      {/* Common Subjects */}
      <div className="mt-12">
        <SectionHeading eyebrow="Shared across branches" title="Common Subjects" />
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {subjects.common.map(s => <SubjectCard subject={s} branchCode={branchCode} key={s.id} />)}
        </div>
      </div>

      {/* Core Subjects */}
      <div className="mt-12">
        <SectionHeading eyebrow={`${branch.code} specific`} title="Core Subjects" />
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {subjects.core.map(s => <SubjectCard subject={s} branchCode={branchCode} key={s.id} />)}
        </div>
      </div>

      {/* Unique feature widgets */}
      <div className="mt-14 grid gap-5 lg:grid-cols-3">
        <Card className="p-6 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-2 font-display text-base font-semibold text-ink-900 dark:text-white">
              <Brain size={18} className="text-coral-500" /> Smart Weak Topics
            </h3>
            <Link to="/profile" className="text-xs font-semibold text-circuit-600 dark:text-circuit-400">View all →</Link>
          </div>
          <div className="mt-5 space-y-3">
            {weakTopics.map(t => (
              <div key={t.topic} className="flex items-center gap-4">
                <div className="w-36 flex-shrink-0 truncate text-sm font-medium text-ink-900 dark:text-white">{t.topic}</div>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-ink-700">
                  <div className="h-full rounded-full bg-coral-500" style={{ width: `${t.accuracy}%` }} />
                </div>
                <span className="w-10 text-right text-xs font-semibold text-slate-500">{t.accuracy}%</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="flex flex-col justify-between bg-ink-950 p-6 text-white">
          <div>
            <h3 className="flex items-center gap-2 font-display text-base font-semibold">
              <Trophy size={18} className="text-amber-400" /> Rank Predictor
            </h3>
            <p className="mt-2 text-sm text-slate-400">Based on your last 5 grand tests, here's your estimated zone.</p>
          </div>
          <div className="mt-5 rounded-xl bg-white/5 p-4 text-center">
            <p className="font-display text-3xl font-bold text-circuit-400">#380 – 420</p>
            <p className="mt-1 text-xs text-slate-400">Estimated state rank range</p>
          </div>
          <Link to="/profile" className="mt-4 flex items-center justify-center gap-1.5 rounded-lg border border-white/15 py-2.5 text-xs font-semibold transition hover:bg-white/5">
            Improve my rank <ArrowRight size={13} />
          </Link>
        </Card>
      </div>

      <div className="mt-5">
        <Card className="flex flex-wrap items-center justify-between gap-4 p-6">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-circuit-500/10 text-circuit-600 dark:text-circuit-400">
              <MapPin size={20} />
            </div>
            <div>
              <h3 className="font-display text-sm font-semibold text-ink-900 dark:text-white">College Predictor</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">See which {branch.code} colleges your predicted rank can reach.</p>
            </div>
          </div>
          <Link to="/revision-hub" className="rounded-lg bg-circuit-500 px-4 py-2.5 text-xs font-semibold text-white shadow-card transition hover:bg-circuit-600">
            Predict colleges
          </Link>
        </Card>
      </div>
    </div>
  )
}
