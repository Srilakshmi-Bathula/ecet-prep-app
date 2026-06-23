import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Branches from './pages/Branches.jsx'
import BranchDashboard from './pages/BranchDashboard.jsx'
import Subject from './pages/Subject.jsx'
import Test from './pages/Test.jsx'
import Results from './pages/Results.jsx'
import Profile from './pages/Profile.jsx'
import RevisionHub from './pages/RevisionHub.jsx'

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F6F7FB] font-body dark:bg-ink-950">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/branches" element={<Branches />} />
          <Route path="/branch/:branchCode" element={<BranchDashboard />} />
          <Route path="/branch/:branchCode/subject/:subjectId" element={<Subject />} />
          <Route path="/branch/:branchCode/subject/:subjectId/test/:mode" element={<Test />} />
          <Route path="/branch/:branchCode/subject/:subjectId/results" element={<Results />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/revision-hub" element={<RevisionHub />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

function NotFound() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-5 py-32 text-center">
      <h1 className="font-display text-4xl font-bold text-ink-900 dark:text-white">404</h1>
      <p className="mt-3 text-slate-500 dark:text-slate-400">This page doesn't exist yet — but your rank still can.</p>
    </div>
  )
}
