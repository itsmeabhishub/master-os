import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { createTopic, deleteTopic } from '../../features/topics/topicsSlice'
import toast from 'react-hot-toast'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LineChart, Line, CartesianGrid,
} from 'recharts'

const TOOLTIP_STYLE = {
  contentStyle: { background: '#161b22', border: '1px solid #2a3441', borderRadius: 8, fontSize: 12, fontFamily: 'Space Grotesk' },
  labelStyle:   { color: '#9ab0c8' },
  itemStyle:    { color: '#00d4ff' },
}

const WEEK_DATA = [
  { day: 'Mon', hours: 2 }, { day: 'Tue', hours: 3 }, { day: 'Wed', hours: 1 },
  { day: 'Thu', hours: 4 }, { day: 'Fri', hours: 2 }, { day: 'Sat', hours: 3 }, { day: 'Sun', hours: 0 },
]
const PROGRESS_DATA = [
  { day: 'D1', pct: 2 },  { day: 'D5',  pct: 8 },  { day: 'D7',  pct: 13 },
  { day: 'D10', pct: 18 },{ day: 'D15', pct: 24 },  { day: 'D20', pct: 32 },
]

const QUIZ_SCORES = [
  { hub: 'JS Q1', score: 90 }, { hub: 'JS Q2', score: 85 },
  { hub: 'JS Q3', score: 78 }, { hub: 'JS Q4', score: 92 },
  { hub: 'DSA Q1', score: 70 }, { hub: 'DSA Q2', score: 65 },
]

const TABS = ['Overview', 'Manage Topics', 'Upload Content', 'Analytics', 'Quiz Scores']

export default function Admin() {
  const dispatch  = useDispatch()
  const [tab, setTab]   = useState(0)
  const [form, setForm] = useState({ hub: 'js', title: '', difficulty: 'Intermediate', youtube: '', theory: '' })

  const handleCreate = async () => {
    if (!form.title.trim()) { toast.error('Topic title required'); return }
    await dispatch(createTopic(form))
    toast.success(`Topic "${form.title}" created!`)
    setForm(f => ({ ...f, title: '', youtube: '', theory: '' }))
  }

  return (
    <div className="animate-fade-in space-y-4">
      {/* Warning banner */}
      <div className="flex items-center gap-3 p-3 rounded-lg border border-red-500/20 bg-red-500/[0.04]">
        <span className="text-xl">🔐</span>
        <span className="text-xs">
          <strong className="text-red-400">Admin Panel</strong>
          <span className="text-text-muted"> — Full control over all learning content, analytics, and user data.</span>
        </span>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border">
        {TABS.map((t, i) => (
          <button key={i} className={`tab ${i === tab ? 'active' : ''}`} onClick={() => setTab(i)}>{t}</button>
        ))}
      </div>

      {/* ── Overview ── */}
      {tab === 0 && (
        <div className="space-y-4">
          <div className="grid grid-cols-4 gap-4">
            {[
              { label: 'Total Study Time', val: '47h 20m', color: 'var(--accent)' },
              { label: 'Topics Completed',  val: '11 / 68', color: 'var(--green)' },
              { label: 'Quiz Avg Score',    val: '84%',      color: 'var(--js)' },
              { label: 'Problems Solved',   val: '23',       color: 'var(--dsa)' },
            ].map(s => (
              <div key={s.label} className="stat-card">
                <div className="text-[10px] font-mono font-semibold text-text-muted uppercase tracking-widest mb-1.5">{s.label}</div>
                <div className="text-2xl font-bold font-mono" style={{ color: s.color }}>{s.val}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="card">
              <div className="text-[11px] font-mono font-semibold text-text-muted uppercase tracking-widest mb-3">📈 Progress Over Time</div>
              <ResponsiveContainer width="100%" height={160}>
                <LineChart data={PROGRESS_DATA}>
                  <CartesianGrid stroke="#2a3441" strokeDasharray="3 3" />
                  <XAxis dataKey="day" tick={{ fill: '#5a7a94', fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#5a7a94', fontSize: 10 }} axisLine={false} tickLine={false} />
                  <Tooltip {...TOOLTIP_STYLE} formatter={v => [`${v}%`, 'Complete']} />
                  <Line type="monotone" dataKey="pct" stroke="#00d4ff" strokeWidth={2} dot={{ r: 3, fill: '#00d4ff' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="card">
              <div className="text-[11px] font-mono font-semibold text-text-muted uppercase tracking-widest mb-3">📊 Daily Study Hours</div>
              <ResponsiveContainer width="100%" height={160}>
                <BarChart data={WEEK_DATA}>
                  <XAxis dataKey="day" tick={{ fill: '#5a7a94', fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis hide />
                  <Tooltip {...TOOLTIP_STYLE} formatter={v => [`${v}h`, 'Study']} />
                  <Bar dataKey="hours" fill="#7c3aed" radius={[4, 4, 0, 0]} fillOpacity={0.8} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* ── Manage Topics ── */}
      {tab === 1 && (
        <div className="grid grid-cols-2 gap-4">
          <div className="card">
            <div className="text-[11px] font-mono font-semibold text-text-muted uppercase tracking-widest mb-4">➕ Add New Topic</div>
            <div className="space-y-3">
              <div>
                <label className="form-label">Hub</label>
                <select className="form-select" value={form.hub} onChange={e => setForm(f => ({ ...f, hub: e.target.value }))}>
                  <option value="js">JavaScript</option>
                  <option value="dsa">DSA</option>
                  <option value="react">React</option>
                </select>
              </div>
              <div>
                <label className="form-label">Topic Name</label>
                <input className="form-input" placeholder="e.g. WeakRef & FinalizationRegistry" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} />
              </div>
              <div>
                <label className="form-label">Difficulty</label>
                <select className="form-select" value={form.difficulty} onChange={e => setForm(f => ({ ...f, difficulty: e.target.value }))}>
                  <option>Beginner</option><option>Intermediate</option><option>Advanced</option>
                </select>
              </div>
              <div>
                <label className="form-label">YouTube Embed URL</label>
                <input className="form-input" placeholder="https://youtube.com/embed/..." value={form.youtube} onChange={e => setForm(f => ({ ...f, youtube: e.target.value }))} />
              </div>
              <div>
                <label className="form-label">Theory Content (Markdown)</label>
                <textarea className="form-input font-mono" rows={4} placeholder="## Topic\n\nExplain here..." value={form.theory} onChange={e => setForm(f => ({ ...f, theory: e.target.value }))} style={{ resize: 'none' }} />
              </div>
              <button className="btn-primary btn w-full justify-center" onClick={handleCreate}>
                ✓ Save Topic
              </button>
            </div>
          </div>

          <div className="card">
            <div className="text-[11px] font-mono font-semibold text-text-muted uppercase tracking-widest mb-4">📋 Existing Topics</div>
            <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
              {['Variables & Data Types', 'Closures', 'Promises & Async/Await', 'Event Loop', 'Prototype Chain'].map(t => (
                <div key={t} className="flex items-center gap-3 p-2.5 bg-bg-card rounded-lg border border-border">
                  <span className="text-xs flex-1 font-medium">{t}</span>
                  <span className="pill pill-js text-[9px]">JS</span>
                  <button className="btn-danger btn text-[11px] px-2 py-1" onClick={() => toast.error('Delete requires backend')}>×</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── Upload Content ── */}
      {tab === 2 && (
        <div className="grid grid-cols-2 gap-4">
          <div className="card">
            <div className="text-[11px] font-mono font-semibold text-text-muted uppercase tracking-widest mb-4">📤 Upload Files</div>
            <div
              className="border-2 border-dashed border-border-strong rounded-xl p-10 text-center cursor-pointer hover:border-brand-cyan/40 hover:bg-brand-cyan/[0.02] transition-all mb-4"
              onDragOver={e => e.preventDefault()}
              onDrop={e => { e.preventDefault(); toast.success('File received — connect backend to save!') }}
              onClick={() => toast('Connect file upload to backend')}
            >
              <div className="text-4xl mb-3">📁</div>
              <div className="text-sm text-text-secondary mb-1">Drop files or click to browse</div>
              <div className="text-xs text-text-muted">.pdf  .md  .js  .jsx  .txt supported</div>
            </div>
            <button className="btn-primary btn w-full justify-center">Upload Files</button>
          </div>

          <div className="card">
            <div className="text-[11px] font-mono font-semibold text-text-muted uppercase tracking-widest mb-4">✂️ Add Code Snippet</div>
            <div className="space-y-3">
              <div>
                <label className="form-label">Snippet Title</label>
                <input className="form-input" placeholder="e.g. Debounce implementation" />
              </div>
              <div>
                <label className="form-label">Hub</label>
                <select className="form-select">
                  <option>JavaScript</option><option>DSA</option><option>React</option>
                </select>
              </div>
              <div>
                <label className="form-label">Code</label>
                <textarea className="form-input font-mono text-xs" rows={8} style={{ resize: 'none' }}
                  placeholder={`function debounce(fn, delay) {\n  let timer;\n  return (...args) => {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), delay);\n  };\n}`} />
              </div>
              <button className="btn-primary btn w-full justify-center" onClick={() => toast.success('Snippet saved!')}>
                Save Snippet
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Analytics ── */}
      {tab === 3 && (
        <div className="space-y-4">
          <div className="card">
            <div className="text-[11px] font-mono font-semibold text-text-muted uppercase tracking-widest mb-3">📊 Learning Analytics</div>
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: 'JS',    pct: 33, done: 8,  total: 24, color: '#f7df1e' },
                { label: 'DSA',   pct: 16, done: 3,  total: 19, color: '#a855f7' },
                { label: 'React', pct: 0,  done: 0,  total: 25, color: '#61dafb' },
              ].map(h => (
                <div key={h.label} className="p-4 bg-bg-card rounded-xl border border-border">
                  <div className="text-xs font-mono text-text-muted mb-2">{h.label} Progress</div>
                  <div className="text-2xl font-bold font-mono mb-1" style={{ color: h.color }}>{h.pct}%</div>
                  <div className="text-xs text-text-muted mb-2">{h.done}/{h.total} topics</div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${h.pct}%`, background: h.color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="text-[11px] font-mono font-semibold text-text-muted uppercase tracking-widest mb-3">⏱ Study Sessions (Last 7 Days)</div>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={WEEK_DATA}>
                <CartesianGrid stroke="#2a3441" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" tick={{ fill: '#5a7a94', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#5a7a94', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip {...TOOLTIP_STYLE} formatter={v => [`${v}h`, 'Study Time']} />
                <Bar dataKey="hours" fill="#00d4ff" radius={[4, 4, 0, 0]} fillOpacity={0.7} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* ── Quiz Scores ── */}
      {tab === 4 && (
        <div className="card">
          <div className="text-[11px] font-mono font-semibold text-text-muted uppercase tracking-widest mb-4">🏆 Quiz Performance Tracker</div>
          <div className="space-y-3">
            {QUIZ_SCORES.map((s, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="text-xs font-mono text-text-muted w-16 flex-shrink-0">{s.hub}</span>
                <div className="flex-1 progress-bar">
                  <div className="progress-fill" style={{ width: `${s.score}%`, background: s.score >= 85 ? '#10b981' : s.score >= 70 ? '#f59e0b' : '#ef4444' }} />
                </div>
                <span className="text-xs font-mono font-bold w-10 text-right"
                  style={{ color: s.score >= 85 ? '#10b981' : s.score >= 70 ? '#f59e0b' : '#ef4444' }}>
                  {s.score}%
                </span>
              </div>
            ))}
          </div>
          <div className="mt-4 p-3 bg-bg-card rounded-lg border border-border text-center">
            <div className="text-2xl font-bold font-mono text-brand-cyan">84%</div>
            <div className="text-xs text-text-muted mt-0.5">Overall average quiz score</div>
          </div>
        </div>
      )}
    </div>
  )
}
