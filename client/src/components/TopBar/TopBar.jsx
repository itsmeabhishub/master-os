import { useLocation, useNavigate } from 'react-router-dom'
import { format } from 'date-fns'

const TITLES = {
  '/dashboard': 'Dashboard',
  '/js':        'JavaScript Hub',
  '/dsa':       'DSA Hub',
  '/react':     'React Hub',
  '/roadmap':   '60-Day Master Plan',
  '/kanban':    'Kanban Board',
  '/timeline':  'Timeline View',
  '/admin':     'Admin Panel',
}

export default function TopBar() {
  const { pathname } = useLocation()
  const navigate     = useNavigate()
  const title        = TITLES[pathname] || 'CodeMaster OS'
  const today        = format(new Date(), 'EEE, MMM d')

  return (
    <header className="h-13 min-h-[52px] bg-bg-secondary border-b border-border flex items-center px-6 gap-4 topbar-gradient relative">
      <h1 className="text-[15px] font-semibold flex-1 tracking-tight">{title}</h1>

      <div className="flex items-center gap-2">
        <span className="text-xs text-text-muted font-mono">{today}</span>

        <button
          className="btn"
          onClick={() => navigate('/roadmap')}
        >
          📅 Roadmap
        </button>

        <button
          className="btn-primary btn"
          onClick={() => navigate(pathname === '/js' ? '/js' : '/dashboard')}
        >
          Continue Learning ↗
        </button>
      </div>
    </header>
  )
}
