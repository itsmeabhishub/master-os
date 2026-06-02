import { useState } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { DAYS_60 } from '../../constants/data'
import { selectProgress } from '../../features/progress/progressSlice'

const PHASE_COLOR  = { js: '#f7df1e', dsa: '#a855f7', react: '#61dafb' }
const PHASE_ICON   = { js: '🟡', dsa: '🔷', react: '⚛️' }
const PHASE_LABEL  = { js: 'JavaScript', dsa: 'DSA', react: 'React' }

const PHASES = [
  { key: 'js',    label: 'Phase 1: JavaScript Mastery', days: 'Days 1–20',  icon: '🟡' },
  { key: 'dsa',   label: 'Phase 2: DSA Mastery',        days: 'Days 21–35', icon: '🔷' },
  { key: 'react', label: 'Phase 3: React Mastery',       days: 'Days 36–60', icon: '⚛️' },
]

export default function Roadmap() {
  const navigate   = useNavigate()
  const progress   = useSelector(selectProgress)
  const currentDay = progress.currentDay || 7
  const [selected, setSelected] = useState(null)

  return (
    <div className="space-y-6 animate-fade-in">

      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="section-title">60-Day Master Plan</h2>
          <p className="section-sub">JavaScript → DSA → React → Job Ready</p>
        </div>
        <div className="flex gap-2">
          {PHASES.map(p => (
            <span key={p.key} className="pill pill-muted text-[11px]">
              {p.icon} {p.days}
            </span>
          ))}
        </div>
      </div>

      {/* Phase grids */}
      {PHASES.map(phase => (
        <div key={phase.key}>
          {/* Phase header */}
          <div className="flex items-center gap-3 mb-3 p-3 rounded-lg border"
            style={{ background: `${PHASE_COLOR[phase.key]}06`, borderLeft: `3px solid ${PHASE_COLOR[phase.key]}`, borderTop: `1px solid ${PHASE_COLOR[phase.key]}20`, borderRight: `1px solid ${PHASE_COLOR[phase.key]}20`, borderBottom: `1px solid ${PHASE_COLOR[phase.key]}20` }}>
            <span className="text-xl">{phase.icon}</span>
            <div>
              <div className="text-sm font-bold">{phase.label}</div>
              <div className="text-xs text-text-muted">{phase.days}</div>
            </div>
            <div className="ml-auto text-xs text-text-muted">
              {DAYS_60.filter(d => d.phase === phase.key && d.day < currentDay).length}/
              {DAYS_60.filter(d => d.phase === phase.key).length} days done
            </div>
          </div>

          {/* Day cards grid */}
          <div className="grid grid-cols-5 gap-2 mb-2">
            {DAYS_60.filter(d => d.phase === phase.key).map(d => {
              const isDone  = d.day < currentDay
              const isToday = d.day === currentDay
              return (
                <div
                  key={d.day}
                  className={`day-card ${isDone ? 'done' : isToday ? 'today' : ''}`}
                  onClick={() => setSelected(selected?.day === d.day ? null : d)}
                >
                  {/* Status dot */}
                  <div className="absolute top-2 right-2 w-2 h-2 rounded-full"
                    style={{ background: isDone ? '#10b981' : isToday ? '#00d4ff' : '#2a3441' }} />

                  <div className="text-[10px] font-mono text-text-muted mb-1">Day {d.day}</div>
                  <div className="text-xs font-semibold leading-snug mb-1">{d.topic}</div>
                  <div className="text-[10px] text-text-muted">{d.tasks.length} tasks</div>

                  {isToday && (
                    <div className="mt-1.5">
                      <span className="text-[9px] px-1.5 py-0.5 rounded-full font-mono text-brand-cyan border border-brand-cyan/30 bg-brand-cyan/10">
                        TODAY
                      </span>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      ))}

      {/* Day detail panel */}
      {selected && (
        <div className="fixed bottom-6 right-6 w-80 card border-border-strong shadow-card z-50 animate-slide-up">
          <div className="flex items-start justify-between mb-3">
            <div>
              <div className="text-xs font-mono text-text-muted mb-0.5">Day {selected.day}</div>
              <div className="text-sm font-bold">{selected.topic}</div>
            </div>
            <button className="text-text-muted hover:text-text-primary text-lg leading-none" onClick={() => setSelected(null)}>×</button>
          </div>
          <div className="space-y-1.5 mb-3">
            {selected.tasks.map((t, i) => (
              <div key={i} className="flex gap-2 text-xs text-text-secondary">
                <span className="text-text-muted flex-shrink-0">{i + 1}.</span>{t}
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <span className="pill pill-muted text-[10px]">
              ~{selected.hoursTarget}h
            </span>
            <button
              className="btn-primary btn ml-auto text-xs"
              onClick={() => navigate(`/${selected.phase}`)}
            >
              Open Hub →
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
