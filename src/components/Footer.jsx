import { Link } from 'react-router-dom'
import { GraduationCap, Instagram, Youtube, Send } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-ink-700 dark:bg-ink-950">
      <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 font-display font-bold text-ink-900 dark:text-white">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-circuit-500 text-white">
                <GraduationCap size={16} />
              </span>
              ECET Pathway
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              C23 regulation ECET preparation built for Andhra Pradesh diploma students — by polytechnic graduates, for polytechnic students.
            </p>
            <div className="mt-4 flex gap-3">
              {[Instagram, Youtube, Send].map((Icon, i) => (
                <a key={i} href="#" className="grid h-8 w-8 place-items-center rounded-full bg-slate-100 text-slate-500 hover:bg-circuit-500 hover:text-white dark:bg-ink-800 dark:text-slate-400">
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          <FooterCol title="Branches" links={['CME', 'CSM', 'ECE', 'EEE', 'Mechanical', 'Civil']} />
          <FooterCol title="Resources" links={['Notes', 'Bit Bank', 'Previous Papers', 'Grand Tests', 'Rank Predictor']} />
          <FooterCol title="Company" links={['About Us', 'Contact', 'Privacy Policy', 'Terms of Use']} />
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-ink-700 dark:text-slate-400 sm:flex-row">
          <p>© 2026 ECET Pathway. Built for AP Diploma students, C23 regulation.</p>
          <p>Not affiliated with SBTET or APSCHE. Educational use only.</p>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ title, links }) {
  return (
    <div>
      <h4 className="font-display text-sm font-semibold text-ink-900 dark:text-white">{title}</h4>
      <ul className="mt-3 space-y-2 text-sm text-slate-500 dark:text-slate-400">
        {links.map(l => (
          <li key={l}>
            <Link to="/branches" className="transition hover:text-circuit-500">{l}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
