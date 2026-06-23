import { Link } from 'react-router-dom'
import {
  ArrowRight, Flame, Target, BookMarked, BarChart3, Trophy, Sparkles,
  CheckCircle2, Quote, Timer,
} from 'lucide-react'
import BranchCard from '../components/BranchCard.jsx'
import Card from '../components/Card.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { branches } from '../data/branches.js'
import { testimonials } from '../data/content.js'

const features = [
  { icon: BookMarked, title: 'Unit-wise Notes', desc: 'Concise, exam-focused notes for every subject mapped exactly to the C23 syllabus.' },
  { icon: Target, title: 'Bit Bank & MCQs', desc: 'Thousands of topic-wise bits sorted by difficulty and previous-year frequency.' },
  { icon: Timer, title: 'Timed Mock Tests', desc: 'Practice and Grand Tests that replicate the real ECET interface and timing.' },
  { icon: BarChart3, title: 'Performance Analytics', desc: 'Accuracy, speed and weak-topic breakdowns after every test you attempt.' },
  { icon: Flame, title: 'Daily Streaks', desc: 'A 10-bit daily challenge that builds consistency without burning you out.' },
  { icon: Trophy, title: 'Rank & College Predictor', desc: 'Estimate your likely rank and shortlist colleges before counselling begins.' },
]

export default function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-ink-950">
        <div className="absolute inset-0 opacity-[0.07]" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, #14B8A6 1px, transparent 0)',
          backgroundSize: '28px 28px',
        }} />
        <div className="absolute -left-32 top-10 h-72 w-72 rounded-full bg-circuit-500/20 blur-3xl" />
        <div className="absolute -right-20 top-40 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="animate-fadeUp">
              <span className="inline-flex items-center gap-2 rounded-full border border-circuit-500/30 bg-circuit-500/10 px-4 py-1.5 text-xs font-semibold text-circuit-400">
                <Sparkles size={13} /> Built for C23 Regulation · AP Diploma
              </span>
              <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl lg:text-[3.2rem]">
                Your shortest path<br /> from <span className="text-circuit-400">diploma</span> to<br />ECET rank.
              </h1>
              <p className="mt-5 max-w-md text-base leading-relaxed text-slate-300">
                Notes, bit banks, previous papers and full-length grand tests — built specifically for CME, CSM, ECE, EEE, Mechanical and Civil diploma students preparing for ECET.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link to="/branches" className="group inline-flex items-center gap-2 rounded-xl bg-circuit-500 px-6 py-3.5 text-sm font-semibold text-white shadow-card transition hover:bg-circuit-600">
                  Choose your branch <ArrowRight size={16} className="transition group-hover:translate-x-1" />
                </Link>
                <Link to="/revision-hub" className="rounded-xl border border-white/15 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/5">
                  Explore Revision Hub
                </Link>
              </div>
              <div className="mt-10 flex flex-wrap gap-8 text-sm text-slate-400">
                <Stat value="22k+" label="Students preparing" />
                <Stat value="9,500+" label="Practice bits" />
                <Stat value="6" label="Branches covered" />
              </div>
            </div>

            {/* Hero panel: live mock test card */}
            <div className="relative animate-fadeUp" style={{ animationDelay: '120ms' }}>
              <Card className="border-white/10 bg-ink-900/80 p-6 backdrop-blur">
                <div className="flex items-center justify-between">
                  <p className="font-display text-sm font-semibold text-white">Daily 10 Bit Challenge</p>
                  <span className="flex items-center gap-1 rounded-full bg-amber-400/10 px-2.5 py-1 text-xs font-bold text-amber-400">
                    <Flame size={12} className="fill-amber-400" /> 14
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-400">Question 3 of 10 · Data Structures</p>

                <div className="mt-5 rounded-xl bg-ink-950/60 p-4">
                  <p className="text-sm text-slate-200">Which traversal of a Binary Search Tree returns nodes in sorted order?</p>
                  <div className="mt-4 space-y-2">
                    {['Pre-order', 'In-order', 'Post-order', 'Level-order'].map((opt, i) => (
                      <div key={opt} className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-sm ${
                        i === 1 ? 'border-circuit-500 bg-circuit-500/10 text-circuit-300' : 'border-white/10 text-slate-300'
                      }`}>
                        {i === 1 ? <CheckCircle2 size={15} className="text-circuit-400" /> : <span className="h-3.5 w-3.5 rounded-full border border-slate-500" />}
                        {opt}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                  {[['78%', 'Accuracy'], ['00:42', 'Avg time'], ['#412', 'Predicted rank']].map(([v, l]) => (
                    <div key={l} className="rounded-lg bg-white/5 py-3">
                      <p className="font-display text-base font-bold text-white">{v}</p>
                      <p className="text-[10px] uppercase tracking-wide text-slate-400">{l}</p>
                    </div>
                  ))}
                </div>
              </Card>
              <div className="absolute -bottom-6 -left-6 hidden rounded-xl bg-amber-400 px-4 py-3 shadow-card sm:block">
                <p className="font-display text-xs font-bold text-ink-950">Rank Predictor →</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO STRIP */}
      <section className="border-b border-slate-200 bg-white py-10 dark:border-ink-700 dark:bg-ink-900/40">
        <div className="mx-auto max-w-5xl px-5 text-center lg:px-8">
          <p className="text-balance text-base leading-relaxed text-slate-600 dark:text-slate-300">
            ECET Pathway is a single home for everything a diploma student needs to clear ECET — built around the actual C23 syllabus, the real exam pattern, and the time pressure of lateral-entry preparation.
          </p>
        </div>
      </section>

      {/* FEATURES */}
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <SectionHeading eyebrow="Why ECET Pathway" title="Everything your prep needs, in one dashboard" center
          subtitle="No more juggling ten different PDFs and YouTube channels — every module is built to fit how diploma exams are actually set." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Card key={f.title} className="animate-fadeUp p-6" style={{ animationDelay: `${i * 60}ms` }}>
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-circuit-500/10 text-circuit-600 dark:text-circuit-400">
                <f.icon size={20} />
              </div>
              <h3 className="mt-4 font-display text-base font-semibold text-ink-900 dark:text-white">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{f.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* BRANCH SELECTION */}
      <section className="bg-slate-50 py-20 dark:bg-ink-900/30">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading eyebrow="Pick your stream" title="Six branches, fully mapped to C23" center
            subtitle="Choose your diploma branch to unlock a dashboard built around its exact common and core subjects." />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {branches.map((b, i) => <BranchCard branch={b} key={b.code} index={i} />)}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <SectionHeading eyebrow="Real results" title="Students who turned prep into rank" center
          subtitle="Diploma students from across Andhra Pradesh, preparing across every branch." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t, i) => (
            <Card key={t.name} className="animate-fadeUp p-6" style={{ animationDelay: `${i * 70}ms` }}>
              <Quote size={18} className="text-circuit-500/40" />
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{t.quote}</p>
              <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4 dark:border-ink-700">
                <div className="grid h-9 w-9 place-items-center rounded-full text-sm font-bold text-white" style={{ background: t.avatarColor }}>
                  {t.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink-900 dark:text-white">{t.name}</p>
                  <p className="text-xs text-slate-400">{t.branch} · {t.rank}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-8">
        <Card className="relative overflow-hidden bg-ink-950 px-8 py-14 text-center">
          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-circuit-500/20 blur-3xl" />
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">Start your streak today.</h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-slate-400">Ten minutes of bits a day is enough to keep every concept sharp till exam day.</p>
          <Link to="/branches" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-circuit-500 px-7 py-3.5 text-sm font-semibold text-white shadow-card transition hover:bg-circuit-600">
            Get started free <ArrowRight size={16} />
          </Link>
        </Card>
      </section>
    </div>
  )
}

function Stat({ value, label }) {
  return (
    <div>
      <p className="font-display text-xl font-bold text-white">{value}</p>
      <p className="text-xs text-slate-500">{label}</p>
    </div>
  )
}
