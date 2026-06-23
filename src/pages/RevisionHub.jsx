import { useState } from 'react'
import { Bookmark, Sparkles, HelpCircle, MapPin, Clock4, ChevronDown } from 'lucide-react'
import Card from '../components/Card.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { faqQuestions, collegePredictorSample, sampleQuestions } from '../data/content.js'
import { branches } from '../data/branches.js'

export default function RevisionHub() {
  const [openFaq, setOpenFaq] = useState(0)

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 lg:px-8">
      <SectionHeading
        eyebrow="One day before exam"
        title="Revision Hub"
        subtitle="Everything condensed for the night before — formulas, frequent questions, and your saved bookmarks."
      />

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <Card className="bg-ink-950 p-6 text-white">
          <Clock4 size={20} className="text-amber-400" />
          <h3 className="mt-3 font-display text-base font-semibold">24-Hour Revision Plan</h3>
          <p className="mt-2 text-sm text-slate-400">A condensed unit-wise checklist — top formulas, definitions, and diagrams for every core subject.</p>
        </Card>
        <Card className="p-6">
          <Sparkles size={20} className="text-circuit-500" />
          <h3 className="mt-3 font-display text-base font-semibold text-ink-900 dark:text-white">Quick Formula Sheet</h3>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">One page per subject with every formula you're likely to need, grouped by unit.</p>
        </Card>
        <Card className="p-6">
          <Bookmark size={20} className="text-coral-500" />
          <h3 className="mt-3 font-display text-base font-semibold text-ink-900 dark:text-white">Bookmarked Questions</h3>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Questions you flagged for review, all in one place.</p>
        </Card>
      </div>

      <div className="mt-12">
        <SectionHeading eyebrow="Saved for later" title="Your Bookmarks" />
        <div className="mt-5 space-y-3">
          {sampleQuestions.slice(0, 4).map(q => (
            <Card key={q.id} className="flex items-start gap-3 p-4">
              <Bookmark size={16} className="mt-0.5 flex-shrink-0 fill-amber-400 text-amber-400" />
              <p className="text-sm text-ink-900 dark:text-white">{q.question}</p>
            </Card>
          ))}
        </div>
      </div>

      <div className="mt-12">
        <SectionHeading eyebrow="Asked the most" title="Frequently Asked ECET Questions" />
        <div className="mt-5 space-y-3">
          {faqQuestions.map((f, i) => (
            <Card key={f.q} className="overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                className="flex w-full items-center justify-between gap-4 p-4 text-left"
              >
                <span className="flex items-center gap-3 text-sm font-medium text-ink-900 dark:text-white">
                  <HelpCircle size={16} className="flex-shrink-0 text-circuit-500" /> {f.q}
                </span>
                <div className="flex flex-shrink-0 items-center gap-3">
                  <span className="rounded-full bg-circuit-500/10 px-2.5 py-1 text-xs font-semibold text-circuit-600 dark:text-circuit-400">{f.freq}% asked</span>
                  <ChevronDown size={16} className={`text-slate-400 transition ${openFaq === i ? 'rotate-180' : ''}`} />
                </div>
              </button>
              {openFaq === i && (
                <p className="border-t border-slate-100 px-4 py-3 text-sm text-slate-500 dark:border-ink-700 dark:text-slate-400">
                  This concept appears almost every year in ECET — review the linked unit notes and attempt the topic-wise bit bank before your test.
                </p>
              )}
            </Card>
          ))}
        </div>
      </div>

      <div className="mt-12">
        <SectionHeading eyebrow="Plan ahead" title="College Predictor" subtitle="A sample of expected closing ranks from last year's counselling — for reference only." />
        <Card className="mt-5 overflow-x-auto p-0">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-100 text-xs uppercase tracking-wide text-slate-400 dark:border-ink-700">
              <tr>
                <th className="px-5 py-3.5">College</th>
                <th className="px-5 py-3.5">Branch</th>
                <th className="px-5 py-3.5">Last Closing Rank</th>
              </tr>
            </thead>
            <tbody>
              {collegePredictorSample.map((c, i) => (
                <tr key={c.college} className={i % 2 ? 'bg-slate-50/60 dark:bg-ink-800/40' : ''}>
                  <td className="px-5 py-3.5 font-medium text-ink-900 dark:text-white">{c.college}</td>
                  <td className="px-5 py-3.5"><span className="rounded-full bg-circuit-500/10 px-2.5 py-1 text-xs font-semibold text-circuit-600 dark:text-circuit-400">{c.branch}</span></td>
                  <td className="px-5 py-3.5 text-slate-500 dark:text-slate-400">{c.closingRank.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
        <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">
          <MapPin size={13} /> Showing sample data across {branches.length} branches. Enter your predicted rank on your profile for a personalised list.
        </div>
      </div>
    </div>
  )
}
