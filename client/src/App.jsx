import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchMe, logout, selectIsLoggedIn, selectAuth } from './features/auth/authSlice'
import Layout from './components/Layout/Layout'
import ProtectedRoute from './routes/ProtectedRoute'
import AdminRoute from './routes/AdminRoute'
import Dashboard from './pages/Dashboard/Dashboard'
import JSHub from './pages/JSHub/JSHub'
import DSAHub from './pages/DSAHub/DSAHub'
import ReactHub from './pages/ReactHub/ReactHub'
import Roadmap from './pages/Roadmap/Roadmap'
import Kanban from './pages/Roadmap/Kanban'
import Timeline from './pages/Roadmap/Timeline'
import Admin from './pages/Admin/Admin'
import Login from './pages/Auth/Login'
import Register from './pages/Auth/Register'

export default function App() {
  const dispatch = useDispatch()
  const { token, initialized } = useSelector(selectAuth)

  useEffect(() => {
    if (token) dispatch(fetchMe())
    // Listen for 401 global logout event
    const handler = () => dispatch(logout())
    window.addEventListener('cm:logout', handler)
    return () => window.removeEventListener('cm:logout', handler)
  }, [dispatch, token])

  if (token && !initialized) {
    return (
      <div className="flex items-center justify-center h-screen bg-bg-primary">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-cyan to-brand-purple flex items-center justify-center font-bold text-bg-primary font-mono text-sm">CM</div>
          <div className="text-text-muted text-sm font-mono animate-pulse">Booting CodeMaster OS...</div>
        </div>
      </div>
    )
  }

  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/login"    element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected routes (wrapped in Layout) */}
        <Route element={<ProtectedRoute />}>
          <Route element={<Layout />}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/js"        element={<JSHub />} />
            <Route path="/dsa"       element={<DSAHub />} />
            <Route path="/react"     element={<ReactHub />} />
            <Route path="/roadmap"   element={<Roadmap />} />
            <Route path="/kanban"    element={<Kanban />} />
            <Route path="/timeline"  element={<Timeline />} />

            {/* Admin-only */}
            <Route element={<AdminRoute />}>
              <Route path="/admin" element={<Admin />} />
            </Route>
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
