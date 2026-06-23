import { useEffect, useMemo, useState } from 'react'
import { useParams, useNavigate, Navigate } from 'react-router-dom'
import { Clock, ChevronLeft, ChevronRight, Flag, Send } from 'lucide-react'
import Card from '../components/Card.jsx'
import { branches } from '../data/branches.js'
import { sampleQuestions } from '../data/content.js'

const DURATION = { practice: 20 * 60, grand: 60 * 60 }

export default function Test() {
  const { branchCode, subjectId, mode } = useParams()
  const navigate = useNavigate()
  const branch = branches.find(b => b.code === branchCode)

  const questions = useMemo(() => {
    const count = mode === 'grand' ? 10 : 6
    return Array.from({ length: count }, (_, i) => sampleQuestions[i % sampleQuestions.length])
  }, [mode])

  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState({})
  const [flagged, setFlagged] = useState({})
  const [secondsLeft, setSecondsLeft] = useState(DURATION[mode] || 1200)

  useEffect(() => {
    if (secondsLeft <= 0) return
    const t = setInterval(() => setSecondsLeft(s => s - 1), 1000)
    return () => clearInterval(t)
  }, [secondsLeft])

  if (!branch) return <Navigate to="/branches" replace />

  const q = questions[current]
  const answeredCount = Object.keys(answers).length

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0')
  const ss = String(secondsLeft % 60).padStart(2, '0')

  function selectOption(idx) {
    setAnswers(a => ({ ...a, [current]: idx }))
  }

  function toggleFlag() {
    setFlagged(f => ({ ...f, [current]: !f[current] }))
  }

  function submit() {
    const correct = questions.reduce((acc, qq, i) => acc + (answers[i] === qq.answer ? 1 : 0), 0)
    navigate(`/branch/${branchCode}/subject/${subjectId}/results`, {
      state: { total: questions.length, correct, answered: answeredCount, timeTaken: (DURATION[mode] || 1200) - secondsLeft, mode },
    })
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 lg:px-8">
      {/* Top bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-card dark:border-ink-700 dark:bg-ink-900">
        <div>
          <p className="font-display text-sm font-bold text-ink-900 dark:text-white">
            {mode === 'grand' ? 'Grand Test' : 'Practice Test'}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">{branch.code} · Question {current + 1} of {questions.length}</p>
        </div>
        <div className={`flex items-center gap-2 rounded-xl px-4 py-2 font-mono text-base font-bold ${
          secondsLeft < 60 ? 'bg-coral-500/10 text-coral-500' : 'bg-circuit-500/10 text-circuit-600 dark:text-circuit-400'
        }`}>
          <Clock size={16} /> {mm}:{ss}
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_260px]">
        {/* Question panel */}
        <Card className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500 dark:bg-ink-800 dark:text-slate-300">
              Q{current + 1}
            </span>
            <button
              onClick={toggleFlag}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                flagged[current] ? 'bg-amber-400/15 text-amber-500' : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-ink-800'
              }`}
            >
              <Flag size={13} /> {flagged[current] ? 'Flagged' : 'Flag for review'}
            </button>
          </div>

          <p className="mt-5 text-lg font-medium leading-relaxed text-ink-900 dark:text-white">{q.question}</p>

          <div className="mt-6 space-y-3">
            {q.options.map((opt, i) => (
              <button
                key={i}
                onClick={() => selectOption(i)}
                className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3.5 text-left text-sm transition ${
                  answers[current] === i
                    ? 'border-circuit-500 bg-circuit-500/10 text-circuit-700 dark:text-circuit-300'
                    : 'border-slate-200 text-slate-700 hover:border-circuit-300 dark:border-ink-700 dark:text-slate-300'
                }`}
              >
                <span className={`grid h-6 w-6 flex-shrink-0 place-items-center rounded-full border text-xs font-bold ${
                  answers[current] === i ? 'border-circuit-500 bg-circuit-500 text-white' : 'border-slate-300 text-slate-400 dark:border-ink-600'
                }`}>
                  {String.fromCharCode(65 + i)}
                </span>
                {opt}
              </button>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-between">
            <button
              disabled={current === 0}
              onClick={() => setCurrent(c => c - 1)}
              className="flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition disabled:opacity-40 dark:border-ink-700 dark:text-slate-300"
            >
              <ChevronLeft size={16} /> Previous
            </button>
            {current === questions.length - 1 ? (
              <button onClick={submit} className="flex items-center gap-1.5 rounded-xl bg-circuit-500 px-5 py-2.5 text-sm font-semibold text-white shadow-card transition hover:bg-circuit-600">
                Submit Test <Send size={15} />
              </button>
            ) : (
              <button onClick={() => setCurrent(c => c + 1)} className="flex items-center gap-1.5 rounded-xl bg-circuit-500 px-5 py-2.5 text-sm font-semibold text-white shadow-card transition hover:bg-circuit-600">
                Next <ChevronRight size={16} />
              </button>
            )}
          </div>
        </Card>

        {/* Navigation grid */}
        <Card className="h-fit p-5">
          <p className="font-display text-sm font-semibold text-ink-900 dark:text-white">Question Map</p>
          <div className="mt-4 grid grid-cols-5 gap-2">
            {questions.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`relative grid h-9 w-9 place-items-center rounded-lg text-xs font-bold transition ${
                  i === current
                    ? 'bg-circuit-500 text-white'
                    : answers[i] !== undefined
                    ? 'bg-circuit-500/15 text-circuit-600 dark:text-circuit-400'
                    : 'bg-slate-100 text-slate-500 dark:bg-ink-800 dark:text-slate-400'
                }`}
              >
                {i + 1}
                {flagged[i] && <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-amber-400" />}
              </button>
            ))}
          </div>
          <div className="mt-5 space-y-2 text-xs text-slate-500 dark:text-slate-400">
            <Legend swatch="bg-circuit-500" label="Current" />
            <Legend swatch="bg-circuit-500/15" label="Answered" />
            <Legend swatch="bg-slate-100 dark:bg-ink-800" label="Not answered" />
            <Legend swatch="bg-amber-400" label="Flagged" round />
          </div>
          <p className="mt-5 border-t border-slate-100 pt-4 text-xs text-slate-500 dark:border-ink-700 dark:text-slate-400">
            {answeredCount} of {questions.length} answered
          </p>
          <button onClick={submit} className="mt-3 w-full rounded-xl bg-ink-900 py-2.5 text-sm font-semibold text-white transition hover:bg-ink-800 dark:bg-white dark:text-ink-900">
            Submit Test
          </button>
        </Card>
      </div>
    </div>
  )
}

function Legend({ swatch, label, round }) {
  return (
    <div className="flex items-center gap-2">
      <span className={`h-3 w-3 ${round ? 'rounded-full' : 'rounded'} ${swatch}`} />
      {label}
    </div>
  )
}
