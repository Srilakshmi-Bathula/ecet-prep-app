# ECET Pathway — Frontend (React + Vite + Tailwind)

Frontend-only UI for an ECET preparation platform for AP Diploma (C23 Regulation) students.

## Run locally
```bash
npm install
npm run dev
```
Then open http://localhost:5173

## Build for production
```bash
npm run build
npm run preview
```

## Structure
```
src/
  components/   Navbar, Footer, Card, BranchCard, SubjectCard, Icon, SectionHeading
  pages/        Home, Branches, BranchDashboard, Subject, Test, Results, Profile, RevisionHub
  data/         dummy data (branches.js, content.js)
  context/      ThemeContext.jsx (dark mode)
```

## Pages & routes
- `/` — Home (hero, features, branch cards, testimonials)
- `/branches` — Branch selection
- `/branch/:branchCode` — Branch dashboard (common + core subjects, weak topics, rank/college predictor)
- `/branch/:branchCode/subject/:subjectId` — Subject modules (Notes, MCQs, Important Qs, Previous Papers, Practice/Grand Test, Bookmarks, Progress)
- `/branch/:branchCode/subject/:subjectId/test/:mode` — Test runner (timer, navigation, submit)
- `/branch/:branchCode/subject/:subjectId/results` — Results (score, accuracy, chart, review)
- `/profile` — Student profile & analytics
- `/revision-hub` — One-day revision hub, FAQs, bookmarks, college predictor

Dark mode toggle is in the navbar (persists via localStorage). This is a frontend-only build with dummy data — no backend/API calls yet.
