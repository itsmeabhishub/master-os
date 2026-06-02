import { format, formatDistanceToNow } from 'date-fns'

// ── Date helpers ──────────────────────────────────────────────────────────────
export const formatDate    = (d) => format(new Date(d), 'MMM d, yyyy')
export const formatTime    = (d) => format(new Date(d), 'HH:mm')
export const fromNow       = (d) => formatDistanceToNow(new Date(d), { addSuffix: true })

// ── Number helpers ────────────────────────────────────────────────────────────
export const clamp   = (val, min, max) => Math.min(Math.max(val, min), max)
export const round1  = (n) => Math.round(n * 10) / 10
export const pct     = (done, total) => total ? Math.round((done / total) * 100) : 0

// ── String helpers ────────────────────────────────────────────────────────────
export const slugify = (str) =>
  str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

export const truncate = (str, max = 60) =>
  str.length > max ? str.slice(0, max) + '…' : str

export const capitalize = (str) =>
  str.charAt(0).toUpperCase() + str.slice(1)

// ── Color helpers ─────────────────────────────────────────────────────────────
export const HUB_COLOR     = { js: '#f7df1e', dsa: '#a855f7', react: '#61dafb' }
export const HUB_ICON      = { js: '🟡',      dsa: '🔷',      react: '⚛️'     }
export const HUB_LABEL     = { js: 'JavaScript', dsa: 'DSA', react: 'React'   }
export const DIFF_COLOR    = { Easy: '#10b981', Medium: '#f59e0b', Hard: '#ef4444' }
export const PHASE_RANGE   = { js: [1,20], dsa: [21,35], react: [36,60] }

export const phaseForDay = (day) => {
  if (day <= 20) return 'js'
  if (day <= 35) return 'dsa'
  return 'react'
}

// ── Async helpers ─────────────────────────────────────────────────────────────
export const sleep = (ms) => new Promise(r => setTimeout(r, ms))

// ── Storage helpers ───────────────────────────────────────────────────────────
export const ls = {
  get:    (key, fallback = null) => { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback } catch { return fallback } },
  set:    (key, val)  => { try { localStorage.setItem(key, JSON.stringify(val)) } catch {} },
  remove: (key)       => { try { localStorage.removeItem(key) } catch {} },
}

// ── Syntax highlighter (simple) ───────────────────────────────────────────────
export function highlightJS(code) {
  return code
    .replace(/\/\/.*/g,
      m => `<span style="color:#5a7a94;font-style:italic">${m}</span>`)
    .replace(/\b(const|let|var|function|return|async|await|new|if|else|for|while|try|catch|finally|throw|class|extends|import|export|default|from|typeof|instanceof|in|of|delete|void|yield)\b/g,
      m => `<span style="color:#c792ea">${m}</span>`)
    .replace(/\b(true|false|null|undefined|NaN|Infinity)\b/g,
      m => `<span style="color:#f78c6c">${m}</span>`)
    .replace(/'([^'\\]|\\.)*'/g,
      m => `<span style="color:#c3e88d">${m}</span>`)
    .replace(/"([^"\\]|\\.)*"/g,
      m => `<span style="color:#c3e88d">${m}</span>`)
    .replace(/`([^`\\]|\\.)*`/g,
      m => `<span style="color:#c3e88d">${m}</span>`)
    .replace(/\b(\d+\.?\d*)\b/g,
      m => `<span style="color:#f78c6c">${m}</span>`)
}
