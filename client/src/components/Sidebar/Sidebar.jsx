import { NavLink, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { logout, selectUser, selectIsAdmin } from '../../features/auth/authSlice'
import { selectStreak, selectOverallPct } from '../../features/progress/progressSlice'

const NAV = [
  { section: 'Overview' },
  { to: '/dashboard', label: 'Dashboard',     dot: '#00d4ff', badge: 'LIVE',  badgeGreen: true },

  { section: 'Learning Hubs' },
  { to: '/js',        label: 'JavaScript Hub', dot: '#f7df1e', badge: '24 topics' },
  { to: '/dsa',       label: 'DSA Hub',        dot: '#a855f7', badge: '19 topics' },
  { to: '/react',     label: 'React Hub',      dot: '#61dafb', badge: '25 topics' },

  { section: 'Roadmap' },
  { to: '/roadmap',   label: '60-Day Plan',    dot: '#10b981', badge: 'Day 7' },
  { to: '/kanban',    label: 'Kanban Board',   dot: '#f59e0b' },
  { to: '/timeline',  label: 'Timeline View',  dot: '#8b5cf6' },
]

export default function Sidebar() {
  const dispatch   = useDispatch()
  const navigate   = useNavigate()
  const user       = useSelector(selectUser)
  const isAdmin    = useSelector(selectIsAdmin)
  const streak     = useSelector(selectStreak)
  const overallPct = useSelector(selectOverallPct)

  return (
    <aside className="w-60 min-w-[240px] bg-bg-secondary border-r border-border flex flex-col overflow-hidden relative sidebar-glow">

      {/* Logo */}
      <div className="px-4 py-5 border-b border-border flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-cyan to-brand-purple flex items-center justify-center text-bg-primary font-bold font-mono text-sm">
          CM
        </div>
        <div>
          <div className="text-sm font-bold tracking-tight">CodeMaster OS</div>
          <div className="text-[10px] text-text-muted font-mono tracking-wide">v2.0 · DEV BUILD</div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3">
        {NAV.map((item, i) => {
          if (item.section) {
            return (
              <div key={i} className="px-4 pt-4 pb-1 text-[10px] font-semibold tracking-widest text-text-muted uppercase">
                {item.section}
              </div>
            )
          }
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `nav-item ${isActive ? 'active' : ''}`
              }
            >
              <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: item.dot }} />
              <span className="flex-1 text-[13px]">{item.label}</span>
              {item.badge && (
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full border font-mono ${
                  item.badgeGreen
                    ? 'bg-green-500/10 border-green-500/30 text-green-400 animate-blink'
                    : 'bg-bg-card border-border-strong text-text-muted'
                }`}>
                  {item.badge}
                </span>
              )}
            </NavLink>
          )
        })}

        {/* Admin link (only if admin) */}
        {isAdmin && (
          <>
            <div className="px-4 pt-4 pb-1 text-[10px] font-semibold tracking-widest text-text-muted uppercase">System</div>
            <NavLink
              to="/admin"
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              <span className="w-2 h-2 rounded-full flex-shrink-0 bg-red-400" />
              <span className="flex-1 text-[13px]">Admin Panel</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded-full border bg-red-500/10 border-red-500/30 text-red-400 font-mono">ADMIN</span>
            </NavLink>
          </>
        )}
      </nav>

      {/* Overall progress bar */}
      <div className="px-4 py-2 border-t border-border">
        <div className="flex justify-between text-[10px] text-text-muted mb-1 font-mono">
          <span>Overall</span>
          <span>{overallPct}%</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill bg-gradient-to-r from-brand-cyan to-brand-purple" style={{ width: `${overallPct}%` }} />
        </div>
      </div>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-border">
        <div className="flex items-center gap-2">
          <div className="text-center">
            <div className="text-lg font-bold text-brand-amber font-mono">🔥{streak}</div>
            <div className="text-[10px] text-text-muted">streak</div>
          </div>
          <div className="ml-auto flex flex-col items-end">
            <div className="text-sm font-semibold">{user?.name || 'Learner'}</div>
            <button
              onClick={() => { dispatch(logout()); navigate('/login') }}
              className="text-[10px] text-text-muted hover:text-red-400 transition-colors"
            >
              Sign out
            </button>
          </div>
        </div>
      </div>
    </aside>
  )
}
