import { useLocation, useParams, Link } from 'react-router-dom'
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'
import { CheckCircle2, XCircle, Clock3, Target, RotateCcw, ArrowRight } from 'lucide-react'
import Card from '../components/Card.jsx'
import { sampleQuestions } from '../data/content.js'

export default function Results() {
  const { state } = useLocation()
  const { branchCode, subjectId } = useParams()

  const total = state?.total ?? 10
  const correct = state?.correct ?? 7
  const answered = state?.answered ?? 9
  const timeTaken = state?.timeTaken ?? 540
  const wrong = answered - correct
  const skipped = total - answered
  const accuracy = answered ? Math.round((correct / answered) * 100) : 0
  const mm = String(Math.floor(timeTaken / 60)).padStart(2, '0')
  const ss = String(timeTaken % 60).padStart(2, '0')

  const data = [
    { name: 'Correct', value: correct, color: '#14B8A6' },
    { name: 'Wrong', value: wrong, color: '#EF6461' },
    { name: 'Skipped', value: skipped, color: '#CBD5E1' },
  ]

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 lg:px-8">
      <div className="text-center">
        <span className="text-xs font-bold uppercase tracking-widest text-circuit-600 dark:text-circuit-400">Test complete</span>
        <h1 className="mt-2 font-display text-3xl font-bold text-ink-900 dark:text-white">Here's how you did</h1>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="grid gap-5 sm:grid-cols-2">
          <StatCard icon={Target} color="#14B8A6" label="Score" value={`${correct} / ${total}`} />
          <StatCard icon={CheckCircle2} color="#14B8A6" label="Accuracy" value={`${accuracy}%`} />
          <StatCard icon={CheckCircle2} color="#14B8A6" label="Correct Answers" value={correct} />
          <StatCard icon={XCircle} color="#EF6461" label="Wrong Answers" value={wrong} />
          <StatCard icon={Clock3} color="#F2B441" label="Time Taken" value={`${mm}:${ss}`} />
          <StatCard icon={Target} color="#6366F1" label="Skipped" value={skipped} />
        </div>

        <Card className="flex flex-col items-center justify-center p-6">
          <p className="font-display text-sm font-semibold text-ink-900 dark:text-white">Performance Split</p>
          <div className="h-48 w-48">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={data} dataKey="value" innerRadius={55} outerRadius={80} paddingAngle={3}>
                  {data.map(d => <Cell key={d.name} fill={d.color} stroke="none" />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap justify-center gap-4 text-xs">
            {data.map(d => (
              <span key={d.name} className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: d.color }} /> {d.name} ({d.value})
              </span>
            ))}
          </div>
        </Card>
      </div>

      {/* Review answers */}
      <div className="mt-12">
        <h2 className="font-display text-lg font-bold text-ink-900 dark:text-white">Review Answers</h2>
        <div className="mt-5 space-y-4">
          {sampleQuestions.slice(0, 5).map((q, i) => {
            const userCorrect = i % 3 !== 1
            return (
              <Card key={q.id} className="p-5">
                <div className="flex items-start gap-3">
                  {userCorrect
                    ? <CheckCircle2 size={18} className="mt-0.5 flex-shrink-0 text-circuit-500" />
                    : <XCircle size={18} className="mt-0.5 flex-shrink-0 text-coral-500" />}
                  <div className="flex-1">
                    <p className="text-sm font-medium text-ink-900 dark:text-white">{i + 1}. {q.question}</p>
                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      {q.options.map((opt, oi) => (
                        <div key={oi} className={`rounded-lg border px-3 py-2 text-xs ${
                          oi === q.answer
                            ? 'border-circuit-500 bg-circuit-500/10 text-circuit-700 dark:text-circuit-300'
                            : 'border-slate-200 text-slate-500 dark:border-ink-700 dark:text-slate-400'
                        }`}>
                          {String.fromCharCode(65 + oi)}. {opt}
                        </div>
                      ))}
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      <span className="font-semibold text-ink-900 dark:text-white">Explanation: </span>{q.explanation}
                    </p>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>

      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Link to={`/branch/${branchCode}/subject/${subjectId}`} className="flex items-center gap-2 rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 dark:border-ink-700 dark:text-slate-300">
          <RotateCcw size={16} /> Retake Test
        </Link>
        <Link to={`/branch/${branchCode}`} className="flex items-center gap-2 rounded-xl bg-circuit-500 px-6 py-3 text-sm font-semibold text-white shadow-card transition hover:bg-circuit-600">
          Back to dashboard <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  )
}

function StatCard({ icon: I, color, label, value }) {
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
