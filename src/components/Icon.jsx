import {
  Cpu, Code2, Radio, Zap, Cog, Building2, Sigma, GitBranch, Server, Database,
  Network, Coffee, Globe, Binary, Brain, Terminal, Activity, Wifi, Plug,
  Sliders, Gauge, Battery, PencilRuler, Thermometer, Droplets, Hammer, Wrench,
  Car, Compass, Bookmark as BookmarkIcon, Mountain, BookOpen, ListChecks, Star,
  History, Pencil, Trophy, TrendingUp, Box,
} from 'lucide-react'

const map = {
  cpu: Cpu, code: Code2, radio: Radio, zap: Zap, cog: Cog, building: Building2,
  sigma: Sigma, 'git-branch': GitBranch, server: Server, database: Database,
  network: Network, coffee: Coffee, globe: Globe, binary: Binary, brain: Brain,
  terminal: Terminal, activity: Activity, wifi: Wifi, plug: Plug, sliders: Sliders,
  gauge: Gauge, battery: Battery, 'pencil-ruler': PencilRuler, thermometer: Thermometer,
  droplets: Droplets, hammer: Hammer, wrench: Wrench, car: Car, compass: Compass,
  bookmark: BookmarkIcon, mountain: Mountain, 'building-2': Building2, bricks: Box,
  'book-open': BookOpen, 'list-checks': ListChecks, star: Star, history: History,
  pencil: Pencil, trophy: Trophy, 'trending-up': TrendingUp,
}

export default function Icon({ name, size = 20, className = '' }) {
  const Cmp = map[name] || Cpu
  return <Cmp size={size} className={className} strokeWidth={2} />
}
