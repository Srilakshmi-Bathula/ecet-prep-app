export const subjectModules = [
  { id: 'notes', label: 'Notes', icon: 'book-open', desc: 'Unit-wise concise notes', tint: 'circuit' },
  { id: 'mcqs', label: 'MCQs / Bits', icon: 'list-checks', desc: 'Topic-wise bit bank', tint: 'amber' },
  { id: 'important', label: 'Important Questions', icon: 'star', desc: 'Exam-weighted picks', tint: 'coral' },
  { id: 'previous', label: 'Previous ECET Papers', icon: 'history', desc: '2018 – 2025 solved sets', tint: 'indigo' },
  { id: 'practice', label: 'Practice Test', icon: 'pencil', desc: '20 question quick test', tint: 'circuit' },
  { id: 'grand', label: 'Grand Test', icon: 'trophy', desc: 'Full-length simulation', tint: 'amber' },
  { id: 'bookmarks', label: 'Bookmarks', icon: 'bookmark', desc: 'Saved for revision', tint: 'coral' },
  { id: 'progress', label: 'Progress', icon: 'trending-up', desc: 'Your subject mastery', tint: 'indigo' },
]

export const sampleQuestions = [
  {
    id: 'q1',
    question: 'Which data structure uses LIFO (Last In First Out) order for accessing elements?',
    options: ['Queue', 'Stack', 'Linked List', 'Tree'],
    answer: 1,
    explanation: 'A Stack follows LIFO — the last element pushed is the first one popped.',
  },
  {
    id: 'q2',
    question: 'In a relational database, a candidate key that is chosen to identify rows uniquely is called the:',
    options: ['Foreign Key', 'Composite Key', 'Primary Key', 'Alternate Key'],
    answer: 2,
    explanation: 'The Primary Key is the candidate key selected to uniquely identify each row.',
  },
  {
    id: 'q3',
    question: 'The time complexity of binary search on a sorted array of n elements is:',
    options: ['O(n)', 'O(n log n)', 'O(log n)', 'O(1)'],
    answer: 2,
    explanation: 'Binary search halves the search space each step, giving O(log n).',
  },
  {
    id: 'q4',
    question: 'Which logic gate produces a HIGH output only when all inputs are HIGH?',
    options: ['OR', 'NAND', 'AND', 'XOR'],
    answer: 2,
    explanation: 'The AND gate outputs HIGH only when every input is HIGH.',
  },
  {
    id: 'q5',
    question: 'Ohm’s Law relates voltage, current and:',
    options: ['Power', 'Resistance', 'Frequency', 'Capacitance'],
    answer: 1,
    explanation: 'Ohm’s Law: V = I × R, relating voltage, current, and resistance.',
  },
  {
    id: 'q6',
    question: 'In OSI model, which layer is responsible for routing packets between networks?',
    options: ['Data Link Layer', 'Network Layer', 'Transport Layer', 'Session Layer'],
    answer: 1,
    explanation: 'The Network Layer (Layer 3) handles logical addressing and routing.',
  },
  {
    id: 'q7',
    question: 'Which normal form removes partial dependency from a relation?',
    options: ['1NF', '2NF', '3NF', 'BCNF'],
    answer: 1,
    explanation: 'Second Normal Form (2NF) removes partial dependencies on a composite key.',
  },
  {
    id: 'q8',
    question: 'The SI unit of magnetic flux is:',
    options: ['Tesla', 'Weber', 'Henry', 'Farad'],
    answer: 1,
    explanation: 'Magnetic flux is measured in Weber (Wb).',
  },
  {
    id: 'q9',
    question: 'Thermodynamics first law is a statement of conservation of:',
    options: ['Mass', 'Momentum', 'Energy', 'Entropy'],
    answer: 2,
    explanation: 'The first law of thermodynamics is the law of conservation of energy.',
  },
  {
    id: 'q10',
    question: 'A simply supported beam carrying a central point load has maximum bending moment at:',
    options: ['Supports', 'Quarter span', 'Mid span', 'Uniformly throughout'],
    answer: 2,
    explanation: 'For a central point load, the bending moment is maximum at mid-span.',
  },
]

export const testimonials = [
  {
    name: 'Naga Lakshmi',
    branch: 'CME · Vijayawada',
    rank: 'Rank 412',
    quote: 'The bit bank and grand tests felt exactly like the real ECET paper. I knew the pattern walking into the exam hall.',
    avatarColor: '#14B8A6',
  },
  {
    name: 'Sai Teja',
    branch: 'ECE · Visakhapatnam',
    rank: 'Rank 187',
    quote: 'Daily 10 Bit Challenge kept me consistent for 60 days straight. That streak is the reason I didn’t lose touch with basics.',
    avatarColor: '#F2B441',
  },
  {
    name: 'Bhavya Sri',
    branch: 'CSM · Guntur',
    rank: 'Rank 96',
    quote: 'Smart Weak Topics pointed out exactly where I was losing marks. Fixed three units in the last month and it showed in my score.',
    avatarColor: '#6366F1',
  },
  {
    name: 'Ravi Kumar',
    branch: 'EEE · Kurnool',
    rank: 'Rank 305',
    quote: 'The one-day-before revision hub is gold. Condensed formulas for every subject saved my last night before the exam.',
    avatarColor: '#EF6461',
  },
]

export const profileData = {
  name: 'Mohammed Arshad',
  branch: 'CME — Computer Engineering',
  college: 'Govt. Polytechnic, Guntur',
  joined: 'Jan 2026',
  completedSubjects: 4,
  totalSubjects: 8,
  testsAttempted: 27,
  currentStreak: 14,
  bestStreak: 22,
  avgAccuracy: 78,
  weeklyActivity: [
    { day: 'Mon', tests: 2 },
    { day: 'Tue', tests: 3 },
    { day: 'Wed', tests: 1 },
    { day: 'Thu', tests: 4 },
    { day: 'Fri', tests: 2 },
    { day: 'Sat', tests: 5 },
    { day: 'Sun', tests: 3 },
  ],
  subjectMastery: [
    { subject: 'DSA', mastery: 72 },
    { subject: 'OS', mastery: 55 },
    { subject: 'DBMS', mastery: 80 },
    { subject: 'CN', mastery: 35 },
    { subject: 'Java', mastery: 60 },
  ],
}

export const weakTopics = [
  { topic: 'Normalization (DBMS)', accuracy: 42, attempts: 18 },
  { topic: 'TCP/IP Layers (CN)', accuracy: 38, attempts: 22 },
  { topic: 'Process Scheduling (OS)', accuracy: 51, attempts: 15 },
  { topic: 'Graph Traversal (DSA)', accuracy: 46, attempts: 20 },
]

export const faqQuestions = [
  { q: 'What is the time complexity of merge sort?', freq: 92 },
  { q: 'Difference between TCP and UDP', freq: 88 },
  { q: 'Normalization forms 1NF to BCNF', freq: 85 },
  { q: 'Difference between process and thread', freq: 81 },
  { q: 'Working of a Full Adder circuit', freq: 76 },
]

export const collegePredictorSample = [
  { college: 'Govt. Polytechnic, Vijayawada', branch: 'CME', closingRank: 1200 },
  { college: 'SVR Polytechnic, Nellore', branch: 'CSM', closingRank: 2400 },
  { college: 'AGR Polytechnic, Guntur', branch: 'ECE', closingRank: 3100 },
  { college: 'Govt. Polytechnic, Kurnool', branch: 'EEE', closingRank: 3600 },
]
