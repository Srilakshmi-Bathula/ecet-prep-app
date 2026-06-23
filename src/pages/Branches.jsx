import BranchCard from '../components/BranchCard.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { branches } from '../data/branches.js'

export default function Branches() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
      <SectionHeading
        eyebrow="Step 1 of 3"
        title="Select your diploma branch"
        subtitle="Your dashboard, subjects and tests will be tailored to this branch's C23 syllabus."
      />
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {branches.map((b, i) => <BranchCard branch={b} key={b.code} index={i} />)}
      </div>
    </div>
  )
}
