import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis,
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
} from 'recharts'
import { selectUser } from '../../features/auth/authSlice'
import {
  selectStreak, selectTotalHours, selectWeeklyHours,
  selectOverallPct, selectProgress,
} from '../../features/progress/progressSlice'
import { DAYS_60, ACHIEVEMENTS } from '../../constants/data'

const StatCard = ({ label, value, sub, color, pct }) => (
  <div className="stat-card">
    <div className="text-[10px] font-mono font-semibold text-text-muted uppercase tracking-widest mb-1.5">{label}</div>
    <div className="text-3xl font-bold font-mono leading-none" style={{ color }}>{value}</div>
    {sub && <div className="text-[11px] text-text-muted mt-1">{sub}</div>}
    {pct !== undefined && (
      <div className="progress-bar mt-3">
        <div className="progress-fill transition-all duration-700" style={{ width: `${pct}%`, background: color }} />
      </div>
    )}
  </div>
)

const WEEK_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export default function Dashboard() {
  const navigate      = useNavigate()
  const user          = useSelector(selectUser)
  const streak        = useSelector(selectStreak)
  const totalHours    = useSelector(selectTotalHours)
  const weeklyHours   = useSelector(selectWeeklyHours)
  const overallPct    = useSelector(selectOverallPct)
  const progress      = useSelector(selectProgress)

  const todayDay = progress.currentDay || 7
  const todayPlan = DAYS_60[todayDay - 1]
  const upcoming  = DAYS_60.filter((d, i) => i >= todayDay && i < todayDay + 5)

  const weekData = WEEK_LABELS.map((day, i) => ({ day, hours: weeklyHours[i] || 0 }))

  const radarData = [
    { subject: 'JS Basics',    A: 65 },
    { subject: 'Async JS',     A: 40 },
    { subject: 'DSA',          A: 20 },
    { subject: 'React',        A: 5  },
    { subject: 'System Design',A: 10 },
    { subject: 'Code Quality', A: 45 },
  ]

  const jsCompleted    = progress.js?.completed?.length  || 0
  const dsaCompleted   = progress.dsa?.completed?.length || 0
  const reactCompleted = progress.react?.completed?.length || 0

  const phaseColor = { js: '#f7df1e', dsa: '#a855f7', react: '#61dafb' }

  return (
    <div className="space-y-5 animate-fade-in">

      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight">
            Good morning, {user?.name?.split(' ')[0] || 'Rahul'} 👋
          </h2>
          <p className="text-xs text-text-muted mt-1">
            Day {todayDay} of 60 · {overallPct}% complete · Keep the streak alive!
          </p>
        </div>
        <div className="flex gap-2">
          <span className="pill pill-green">✓ JavaScript Phase</span>
          <span className="pill pill-cyan">⚡ Day {todayDay}</span>
        </div>
      </div>

      {/* Stat Row */}
      <div className="grid grid-cols-4 gap-4">
        <StatCard label="Overall Progress" value={`${overallPct}%`}
          sub={`${jsCompleted + dsaCompleted + reactCompleted}/68 topics`}
          color="var(--accent)" pct={overallPct} />
        <StatCard label="JavaScript" value={`${Math.round(jsCompleted / 24 * 100)}%`}
          sub={`${jsCompleted}/24 topics`} color="var(--js)" pct={Math.round(jsCompleted / 24 * 100)} />
        <StatCard label="DSA" value={`${Math.round(dsaCompleted / 19 * 100)}%`}
          sub={`${dsaCompleted}/19 topics`} color="var(--dsa)" pct={Math.round(dsaCompleted / 19 * 100)} />
        <StatCard label="React" value={`${Math.round(reactCompleted / 25 * 100)}%`}
          sub={`${reactCompleted}/25 topics`} color="var(--react)" pct={Math.round(reactCompleted / 25 * 100)} />
      </div>

      {/* Middle Row */}
      <div className="grid grid-cols-2 gap-4">

        {/* Today's Plan */}
        <div className="card">
          <div className="text-[11px] font-mono font-semibold text-text-muted uppercase tracking-widest mb-3">
            📅 Today · Day {todayDay}
          </div>
          {todayPlan && (
            <>
              <div className="flex items-center gap-3 p-3 rounded-lg border mb-3"
                style={{ background: `${phaseColor[todayPlan.phase]}08`, borderColor: `${phaseColor[todayPlan.phase]}25` }}>
                <span className="text-2xl">{todayPlan.phase === 'js' ? '🟡' : todayPlan.phase === 'dsa' ? '🔷' : '⚛️'}</span>
                <div>
                  <div className="text-sm font-semibold">{todayPlan.topic}</div>
                  <div className="text-[11px] text-text-muted mt-0.5">
                    {todayPlan.phase.toUpperCase()} Hub · ~{todayPlan.hoursTarget} hrs
                  </div>
                </div>
                <button
                  className="btn-primary btn ml-auto text-xs"
                  onClick={() => navigate(`/${todayPlan.phase}`)}
                >
                  Open →
                </button>
              </div>

              <div className="space-y-1.5">
                {todayPlan.tasks.map((task, i) => (
                  <div key={i} className="flex items-center gap-2.5 py-2 border-b border-border text-xs">
                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center text-[9px] flex-shrink-0
                      ${i < 2 ? 'bg-green-500/10 border-green-500/40 text-green-400' : 'border-border-strong text-transparent'}`}>
                      {i < 2 ? '✓' : ''}
                    </div>
                    <span className={i < 2 ? 'text-text-muted line-through' : 'text-text-secondary'}>{task}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Weekly Chart */}
        <div className="card">
          <div className="text-[11px] font-mono font-semibold text-text-muted uppercase tracking-widest mb-3">
            📊 Weekly Study Hours
          </div>
          <ResponsiveContainer width="100%" height={140}>
            <BarChart data={weekData} barCategoryGap="30%">
              <XAxis dataKey="day" tick={{ fill: '#5a7a94', fontSize: 11, fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip
                contentStyle={{ background: '#161b22', border: '1px solid #2a3441', borderRadius: 8, fontSize: 12, fontFamily: 'Space Grotesk' }}
                labelStyle={{ color: '#9ab0c8' }}
                itemStyle={{ color: '#00d4ff' }}
                formatter={(v) => [`${v}h`, 'Study']}
              />
              <Bar dataKey="hours" fill="#00d4ff" radius={[4, 4, 0, 0]}
                fillOpacity={0.8} />
            </BarChart>
          </ResponsiveContainer>

          <div className="flex justify-between text-xs text-text-secondary mt-2">
            <span>Total: <strong className="text-text-primary">{totalHours}h</strong> this week</span>
            <span>Goal: <strong className="text-brand-cyan">21h</strong></span>
          </div>
          <div className="progress-bar mt-2">
            <div className="progress-fill bg-gradient-to-r from-brand-cyan to-brand-purple"
              style={{ width: `${Math.min(100, Math.round(totalHours / 21 * 100))}%` }} />
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-2 gap-4">

        {/* Skill Radar */}
        <div className="card">
          <div className="text-[11px] font-mono font-semibold text-text-muted uppercase tracking-widest mb-2">
            🎯 Skill Radar
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#2a3441" />
              <PolarAngleAxis dataKey="subject"
                tick={{ fill: '#9ab0c8', fontSize: 11, fontFamily: 'Space Grotesk' }} />
              <Radar name="Skills" dataKey="A" stroke="#00d4ff" fill="#00d4ff" fillOpacity={0.15} strokeWidth={1.5} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Achievements + Upcoming */}
        <div className="space-y-4">
          <div className="card">
            <div className="text-[11px] font-mono font-semibold text-text-muted uppercase tracking-widest mb-3">
              🏆 Achievements
            </div>
            <div className="flex flex-wrap gap-3">
              {ACHIEVEMENTS.slice(0, 6).map((badge) => {
                const earned = badge.id === 'streak_7' || badge.id === 'speed' || badge.id === 'reader' || badge.id === 'quiz_ace'
                return (
                  <div key={badge.id} className="flex flex-col items-center gap-1 cursor-pointer hover:-translate-y-0.5 transition-transform">
                    <div className="w-11 h-11 rounded-full flex items-center justify-center text-xl relative"
                      style={{
                        background: earned ? `${badge.color}18` : 'rgba(255,255,255,0.03)',
                        border: `1.5px solid ${earned ? badge.color : '#2a3441'}`,
                        filter: earned ? 'none' : 'grayscale(1) opacity(0.4)',
                      }}>
                      {badge.icon}
                      {earned && (
                        <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-green-500 flex items-center justify-center text-[8px] border-2 border-bg-tertiary">✓</span>
                      )}
                    </div>
                    <span className="text-[10px] text-text-muted font-mono text-center leading-tight">{badge.label}</span>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="card">
            <div className="text-[11px] font-mono font-semibold text-text-muted uppercase tracking-widest mb-2">
              🗓 Upcoming Topics
            </div>
            <div className="space-y-1.5">
              {upcoming.map((d) => (
                <div key={d.day} className="topic-item" onClick={() => navigate(`/${d.phase}`)}>
                  <div className="w-7 h-7 rounded-md flex items-center justify-center text-[11px] font-bold font-mono flex-shrink-0"
                    style={{ background: `${phaseColor[d.phase]}15`, color: phaseColor[d.phase] }}>
                    {d.day}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-medium truncate">{d.topic}</div>
                    <div className="text-[10px] text-text-muted">{d.tasks[0]}</div>
                  </div>
                  <span className={`pill ml-auto text-[9px] ${d.phase === 'js' ? 'pill-js' : d.phase === 'dsa' ? 'pill-dsa' : 'pill-react'}`}>
                    {d.phase.toUpperCase()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
