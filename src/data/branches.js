// Dummy data for the six C23 diploma branches
export const branches = [
  { code: 'CME', name: 'Computer Engineering', tagline: 'Hardware meets logic', color: '#14B8A6', icon: 'cpu', students: '4.2k', subjectsCount: 8 },
  { code: 'CSM', name: 'Computer Science Engineering', tagline: 'Code your way to ECET', color: '#6366F1', icon: 'code', students: '5.6k', subjectsCount: 8 },
  { code: 'ECE', name: 'Electronics & Communication', tagline: 'Signals, systems, success', color: '#F2B441', icon: 'radio', students: '3.8k', subjectsCount: 9 },
  { code: 'EEE', name: 'Electrical & Electronics', tagline: 'Power your rank', color: '#EF6461', icon: 'zap', students: '3.1k', subjectsCount: 9 },
  { code: 'MECH', name: 'Mechanical Engineering', tagline: 'Built on fundamentals', color: '#0EA5E9', icon: 'cog', students: '2.9k', subjectsCount: 8 },
  { code: 'CIVIL', name: 'Civil Engineering', tagline: 'Foundation for your future', color: '#84CC16', icon: 'building', students: '2.4k', subjectsCount: 8 },
]

export const subjectsByBranch = {
  CME: {
    common: [
      { id: 'eng-math', name: 'Engineering Mathematics', icon: 'sigma', progress: 64 },
      { id: 'eng-mech', name: 'Applied Mechanics', icon: 'cog', progress: 40 },
    ],
    core: [
      { id: 'dsa', name: 'Data Structures', icon: 'git-branch', progress: 72 },
      { id: 'os', name: 'Operating Systems', icon: 'server', progress: 55 },
      { id: 'dbms', name: 'Database Management', icon: 'database', progress: 80 },
      { id: 'cn', name: 'Computer Networks', icon: 'network', progress: 35 },
      { id: 'java', name: 'Java Programming', icon: 'coffee', progress: 60 },
      { id: 'webtech', name: 'Web Technologies', icon: 'globe', progress: 48 },
    ],
  },
  CSM: {
    common: [
      { id: 'eng-math', name: 'Engineering Mathematics', icon: 'sigma', progress: 58 },
      { id: 'digital-logic', name: 'Digital Logic Design', icon: 'binary', progress: 44 },
    ],
    core: [
      { id: 'dsa', name: 'Data Structures', icon: 'git-branch', progress: 70 },
      { id: 'ai-ml', name: 'AI & Machine Learning', icon: 'brain', progress: 30 },
      { id: 'dbms', name: 'Database Management', icon: 'database', progress: 66 },
      { id: 'os', name: 'Operating Systems', icon: 'server', progress: 52 },
      { id: 'python', name: 'Python Programming', icon: 'terminal', progress: 75 },
      { id: 'cn', name: 'Computer Networks', icon: 'network', progress: 38 },
    ],
  },
  ECE: {
    common: [
      { id: 'eng-math', name: 'Engineering Mathematics', icon: 'sigma', progress: 50 },
      { id: 'electrical-tech', name: 'Electrical Technology', icon: 'zap', progress: 42 },
    ],
    core: [
      { id: 'electronic-devices', name: 'Electronic Devices', icon: 'cpu', progress: 68 },
      { id: 'digital-electronics', name: 'Digital Electronics', icon: 'binary', progress: 55 },
      { id: 'analog-comm', name: 'Analog Communication', icon: 'radio', progress: 40 },
      { id: 'microprocessors', name: 'Microprocessors', icon: 'cpu', progress: 33 },
      { id: 'signals', name: 'Signals & Systems', icon: 'activity', progress: 47 },
      { id: 'em-fields', name: 'EM Fields & Waves', icon: 'wifi', progress: 25 },
    ],
  },
  EEE: {
    common: [
      { id: 'eng-math', name: 'Engineering Mathematics', icon: 'sigma', progress: 61 },
      { id: 'electronic-devices', name: 'Basic Electronics', icon: 'cpu', progress: 45 },
    ],
    core: [
      { id: 'circuits', name: 'Electrical Circuits', icon: 'zap', progress: 70 },
      { id: 'machines', name: 'Electrical Machines', icon: 'cog', progress: 39 },
      { id: 'power-systems', name: 'Power Systems', icon: 'plug', progress: 28 },
      { id: 'control-systems', name: 'Control Systems', icon: 'sliders', progress: 50 },
      { id: 'measurements', name: 'Electrical Measurements', icon: 'gauge', progress: 62 },
      { id: 'power-electronics', name: 'Power Electronics', icon: 'battery', progress: 33 },
    ],
  },
  MECH: {
    common: [
      { id: 'eng-math', name: 'Engineering Mathematics', icon: 'sigma', progress: 55 },
      { id: 'eng-drawing', name: 'Engineering Drawing', icon: 'pencil-ruler', progress: 65 },
    ],
    core: [
      { id: 'thermodynamics', name: 'Thermodynamics', icon: 'thermometer', progress: 48 },
      { id: 'fluid-mechanics', name: 'Fluid Mechanics', icon: 'droplets', progress: 36 },
      { id: 'strength-materials', name: 'Strength of Materials', icon: 'hammer', progress: 58 },
      { id: 'manufacturing', name: 'Manufacturing Technology', icon: 'wrench', progress: 41 },
      { id: 'machine-design', name: 'Machine Design', icon: 'cog', progress: 30 },
      { id: 'auto-engineering', name: 'Automobile Engineering', icon: 'car', progress: 52 },
    ],
  },
  CIVIL: {
    common: [
      { id: 'eng-math', name: 'Engineering Mathematics', icon: 'sigma', progress: 60 },
      { id: 'eng-drawing', name: 'Engineering Drawing', icon: 'pencil-ruler', progress: 55 },
    ],
    core: [
      { id: 'surveying', name: 'Surveying', icon: 'compass', progress: 44 },
      { id: 'building-materials', name: 'Building Materials', icon: 'bricks', progress: 67 },
      { id: 'strength-materials', name: 'Strength of Materials', icon: 'hammer', progress: 38 },
      { id: 'structural-analysis', name: 'Structural Analysis', icon: 'building-2', progress: 29 },
      { id: 'geotechnical', name: 'Geotechnical Engineering', icon: 'mountain', progress: 33 },
      { id: 'water-resources', name: 'Water Resources Engg.', icon: 'droplets', progress: 46 },
    ],
  },
}
