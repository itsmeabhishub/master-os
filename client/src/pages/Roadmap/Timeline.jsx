import { useSelector } from 'react-redux'
import { selectProgress } from '../../features/progress/progressSlice'

const MILESTONES = [
  { day: 1,  phase: 'js',    title: 'JavaScript Mastery Begins',       desc: 'Variables, Scope, Data Types fundamentals' },
  { day: 5,  phase: 'js',    title: 'Async JavaScript',                desc: 'Event Loop, Call Stack, Execution Context' },
  { day: 7,  phase: 'js',    title: 'Promises & Async/Await',          desc: 'You are here — keep pushing!' },
  { day: 10, phase: 'js',    title: 'Functional JS Patterns',          desc: 'Currying, Debounce, Throttle, Composition' },
  { day: 14, phase: 'js',    title: 'Design Patterns',                 desc: 'GoF patterns in modern JavaScript' },
  { day: 20, phase: 'js',    title: '🟡 JavaScript Mastery Complete',  desc: 'Ship a full Vanilla JS project' },
  { day: 21, phase: 'dsa',   title: 'DSA Phase Begins',                desc: 'Arrays, Strings, Linked Lists' },
  { day: 26, phase: 'dsa',   title: 'Binary Search & Two Pointers',    desc: 'Core algorithmic patterns' },
  { day: 29, phase: 'dsa',   title: 'Trees & Graphs',                  desc: 'BFS, DFS, Tree algorithms' },
  { day: 33, phase: 'dsa',   title: 'Dynamic Programming',             desc: 'Fibonacci, Knapsack, Coin Change' },
  { day: 35, phase: 'dsa',   title: '🔷 DSA Complete',                 desc: 'LeetCode mock contest + review' },
  { day: 36, phase: 'react', title: 'React Phase Begins',              desc: 'JSX, Components, State, Props' },
  { day: 42, phase: 'react', title: 'Hooks Mastery',                   desc: 'All built-in hooks + custom hooks' },
  { day: 45, phase: 'react', title: 'State Management',                desc: 'Redux Toolkit, RTK Query, React Query' },
  { day: 48, phase: 'react', title: 'Auth & Security',                 desc: 'JWT, protected routes, refresh tokens' },
  { day: 50, phase: 'react', title: 'Performance',                     desc: 'Lazy loading, memoization, profiling' },
  { day: 55, phase: 'react', title: 'Full Stack Mini Projects',        desc: 'Blog + Dashboard + Portfolio' },
  { day: 58, phase: 'react', title: 'Interview Prep Sprint',           desc: '50 React Q&A + system design mock' },
  { day: 60, phase: 'react', title: '🎉 JOB READY!',                  desc: 'Apply to your dream companies!' },
]

const PHASE_COLOR = { js: '#f7df1e', dsa: '#a855f7', react: '#61dafb' }
const PHASE_LABEL = { js: 'JS', dsa: 'DSA', react: 'React' }

export default function Timeline() {
  const progress   = useSelector(selectProgress)
  const currentDay = progress.currentDay || 7

  return (
    <div className="animate-fade-in space-y-5">
      <div>
        <h2 className="section-title">Timeline View</h2>
        <p className="section-sub">Your 60-day journey — {currentDay}/60 days in</p>
      </div>

      {/* Progress overview */}
      <div className="grid grid-cols-3 gap-4 mb-2">
        {['js', 'dsa', 'react'].map(hub => {
          const milestones = MILESTONES.filter(m => m.phase === hub)
          const done       = milestones.filter(m => m.day < currentDay).length
          return (
            <div key={hub} className="card" style={{ borderLeft: `3px solid ${PHASE_COLOR[hub]}` }}>
              <div className="text-xs font-mono text-text-muted uppercase tracking-widest mb-1">{hub === 'js' ? 'JavaScript' : hub === 'dsa' ? 'DSA' : 'React'} Phase</div>
              <div className="text-2xl font-bold font-mono" style={{ color: PHASE_COLOR[hub] }}>
                {done}/{milestones.length}
              </div>
              <div className="text-xs text-text-muted">milestones reached</div>
              <div className="progress-bar mt-2">
                <div className="progress-fill" style={{ width: `${Math.round(done / milestones.length * 100)}%`, background: PHASE_COLOR[hub] }} />
              </div>
            </div>
          )
        })}
      </div>

      {/* Timeline */}
      <div className="relative pl-9">
        {/* Vertical line */}
        <div className="absolute left-3 top-0 bottom-0 w-px"
          style={{ background: 'linear-gradient(180deg, #f7df1e, #a855f7, #61dafb)' }} />

        {MILESTONES.map((m, i) => {
          const isDone  = m.day < currentDay
          const isToday = m.day === currentDay
          const color   = PHASE_COLOR[m.phase]
          return (
            <div key={i} className="tl-item relative" style={isToday ? { borderColor: `${color}40`, background: `${color}06` } : {}}>
              {/* Dot */}
              <div className="tl-dot" style={{
                borderColor: color,
                background: isDone || isToday ? color : 'transparent',
              }} />

              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-[10px] font-mono text-text-muted">Day {m.day}</span>
                    {isToday && (
                      <span className="text-[9px] px-1.5 py-0.5 rounded-full font-mono text-brand-cyan border border-brand-cyan/30 bg-brand-cyan/10 animate-blink">
                        ← TODAY
                      </span>
                    )}
                  </div>
                  <div className="text-sm font-semibold">{m.title}</div>
                  <div className="text-xs text-text-muted mt-0.5">{m.desc}</div>
                </div>

                <div className="flex-shrink-0 flex items-center gap-2">
                  <span className="text-[10px] px-2 py-0.5 rounded-full border font-mono"
                    style={{ color, borderColor: `${color}35`, background: `${color}10` }}>
                    {PHASE_LABEL[m.phase]}
                  </span>
                  <span className={`pill text-[10px] ${isDone ? 'pill-green' : isToday ? 'pill-cyan' : 'pill-muted'}`}>
                    {isDone ? 'Done' : isToday ? 'Now' : 'Upcoming'}
                  </span>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
