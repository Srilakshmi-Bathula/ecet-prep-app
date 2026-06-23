import { BarChart, Bar, XAxis, ResponsiveContainer, Tooltip, RadialBarChart, RadialBar } from 'recharts'
import { Flame, BookOpen, ClipboardCheck, Award, MapPin, Calendar } from 'lucide-react'
import Card from '../components/Card.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { profileData } from '../data/content.js'

export default function Profile() {
  const p = profileData

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 lg:px-8">
      {/* Profile header */}
      <Card className="flex flex-wrap items-center gap-6 p-7">
        <div className="grid h-20 w-20 flex-shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-circuit-500 to-circuit-600 font-display text-2xl font-bold text-white shadow-card">
          {p.name.split(' ').map(n => n[0]).join('')}
        </div>
        <div className="flex-1">
          <h1 className="font-display text-2xl font-bold text-ink-900 dark:text-white">{p.name}</h1>
          <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1"><BookOpen size={13} /> {p.branch}</span>
            <span className="flex items-center gap-1"><MapPin size={13} /> {p.college}</span>
            <span className="flex items-center gap-1"><Calendar size={13} /> Joined {p.joined}</span>
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-full bg-amber-400/10 px-4 py-2 text-sm font-bold text-amber-500">
          <Flame size={16} className="fill-amber-500" /> {p.currentStreak} day streak
        </div>
      </Card>

      {/* Stat cards */}
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={BookOpen} color="#14B8A6" value={`${p.completedSubjects}/${p.totalSubjects}`} label="Subjects Completed" />
        <StatCard icon={ClipboardCheck} color="#6366F1" value={p.testsAttempted} label="Tests Attempted" />
        <StatCard icon={Flame} color="#F2B441" value={`${p.bestStreak} days`} label="Best Streak" />
        <StatCard icon={Award} color="#EF6461" value={`${p.avgAccuracy}%`} label="Average Accuracy" />
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        {/* Weekly activity */}
        <Card className="p-6">
          <SectionHeading eyebrow="This week" title="Test Activity" />
          <div className="mt-4 h-56">
            <ResponsiveContainer>
              <BarChart data={p.weeklyActivity}>
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94A3B8' }} />
                <Tooltip cursor={{ fill: 'rgba(20,184,166,0.08)' }} contentStyle={{ borderRadius: 10, border: 'none', fontSize: 12 }} />
                <Bar dataKey="tests" radius={[6, 6, 0, 0]} fill="#14B8A6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Overall progress radial */}
        <Card className="flex flex-col items-center justify-center p-6">
          <p className="font-display text-sm font-semibold text-ink-900 dark:text-white">Overall Progress</p>
          <div className="h-44 w-44">
            <ResponsiveContainer>
              <RadialBarChart innerRadius="70%" outerRadius="100%" data={[{ value: p.avgAccuracy, fill: '#14B8A6' }]} startAngle={90} endAngle={-270}>
                <RadialBar dataKey="value" cornerRadius={20} background={{ fill: '#E2E8F0' }} />
              </RadialBarChart>
            </ResponsiveContainer>
          </div>
          <p className="-mt-28 font-display text-3xl font-bold text-ink-900 dark:text-white">{p.avgAccuracy}%</p>
          <p className="mt-24 text-xs text-slate-500 dark:text-slate-400">Across all subjects</p>
        </Card>
      </div>

      {/* Subject mastery */}
      <Card className="mt-6 p-6">
        <SectionHeading eyebrow="Subject breakdown" title="Mastery by Subject" />
        <div className="mt-5 space-y-4">
          {p.subjectMastery.map(s => (
            <div key={s.subject} className="flex items-center gap-4">
              <span className="w-20 flex-shrink-0 text-sm font-medium text-ink-900 dark:text-white">{s.subject}</span>
              <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-ink-700">
                <div className="h-full rounded-full bg-circuit-500" style={{ width: `${s.mastery}%` }} />
              </div>
              <span className="w-10 text-right text-xs font-semibold text-slate-500">{s.mastery}%</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

function StatCard({ icon: I, color, value, label }) {
  return (
    <Card className="p-5">
      <div className="grid h-10 w-10 place-items-center rounded-xl" style={{ background: `${color}1A`, color }}>
        <I size={18} />
      </div>
      <p className="mt-3 font-display text-2xl font-bold text-ink-900 dark:text-white">{value}</p>
      <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
    </Card>
  )
}
