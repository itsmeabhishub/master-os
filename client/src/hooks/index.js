import { useState, useEffect, useCallback, useRef } from 'react'
import api from '../utils/api'

// ── useLocalStorage ───────────────────────────────────────────────────────────
export function useLocalStorage(key, initialValue) {
  const [stored, setStored] = useState(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch {
      return initialValue
    }
  })

  const setValue = useCallback((value) => {
    try {
      const val = value instanceof Function ? value(stored) : value
      setStored(val)
      window.localStorage.setItem(key, JSON.stringify(val))
    } catch (err) {
      console.error('useLocalStorage error:', err)
    }
  }, [key, stored])

  return [stored, setValue]
}

// ── useDebounce ───────────────────────────────────────────────────────────────
export function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const handler = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(handler)
  }, [value, delay])

  return debounced
}

// ── useThrottle ───────────────────────────────────────────────────────────────
export function useThrottle(value, limit = 300) {
  const [throttled, setThrottled] = useState(value)
  const lastRan = useRef(Date.now())

  useEffect(() => {
    const diff = limit - (Date.now() - lastRan.current)
    if (diff <= 0) {
      lastRan.current = Date.now()
      setThrottled(value)
    } else {
      const handler = setTimeout(() => {
        lastRan.current = Date.now()
        setThrottled(value)
      }, diff)
      return () => clearTimeout(handler)
    }
  }, [value, limit])

  return throttled
}

// ── useFetch ──────────────────────────────────────────────────────────────────
export function useFetch(url, options = {}) {
  const [data,    setData]    = useState(null)
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)

  useEffect(() => {
    if (!url) return
    let cancelled = false

    const fetchData = async () => {
      setLoading(true)
      setError(null)
      try {
        const { data: res } = await api.get(url, options)
        if (!cancelled) setData(res)
      } catch (err) {
        if (!cancelled) setError(err.response?.data?.message || err.message)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    fetchData()
    return () => { cancelled = true }
  }, [url])

  return { data, loading, error }
}

// ── useCountdown ──────────────────────────────────────────────────────────────
export function useCountdown(initialSeconds) {
  const [seconds,  setSeconds]  = useState(initialSeconds)
  const [isActive, setIsActive] = useState(false)

  useEffect(() => {
    if (!isActive || seconds <= 0) return
    const id = setInterval(() => setSeconds(s => s - 1), 1000)
    return () => clearInterval(id)
  }, [isActive, seconds])

  return {
    seconds,
    isActive,
    isExpired: seconds <= 0,
    start:  () => setIsActive(true),
    pause:  () => setIsActive(false),
    reset:  () => { setSeconds(initialSeconds); setIsActive(false) },
    format: () => `${String(Math.floor(seconds / 60)).padStart(2,'0')}:${String(seconds % 60).padStart(2,'0')}`,
  }
}

// ── useClickOutside ───────────────────────────────────────────────────────────
export function useClickOutside(ref, handler) {
  useEffect(() => {
    const listener = (e) => {
      if (!ref.current || ref.current.contains(e.target)) return
      handler(e)
    }
    document.addEventListener('mousedown', listener)
    document.addEventListener('touchstart', listener)
    return () => {
      document.removeEventListener('mousedown', listener)
      document.removeEventListener('touchstart', listener)
    }
  }, [ref, handler])
}

// ── useKeyPress ───────────────────────────────────────────────────────────────
export function useKeyPress(targetKey) {
  const [pressed, setPressed] = useState(false)

  useEffect(() => {
    const down = (e) => { if (e.key === targetKey) setPressed(true)  }
    const up   = (e) => { if (e.key === targetKey) setPressed(false) }
    window.addEventListener('keydown', down)
    window.addEventListener('keyup',   up)
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup',   up)
    }
  }, [targetKey])

  return pressed
}

// ── useProgress (poll server) ─────────────────────────────────────────────────
export function useProgressSync(intervalMs = 30000) {
  const [synced, setSynced] = useState(false)

  useEffect(() => {
    const sync = async () => {
      try {
        const { data } = await api.get('/progress')
        // You can dispatch to Redux here if needed
        setSynced(true)
        return data
      } catch { /* silent */ }
    }

    sync()
    const id = setInterval(sync, intervalMs)
    return () => clearInterval(id)
  }, [intervalMs])

  return synced
}
