import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { loginUser, clearError, selectAuth } from '../../features/auth/authSlice'
import toast from 'react-hot-toast'

export default function Login() {
  const dispatch  = useDispatch()
  const navigate  = useNavigate()
  const { loading, error, token } = useSelector(selectAuth)
  const [form, setForm] = useState({ email: '', password: '' })

  useEffect(() => { if (token) navigate('/dashboard') }, [token, navigate])
  useEffect(() => { if (error) toast.error(error) }, [error])

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(clearError())
    dispatch(loginUser(form))
  }

  return (
    <div className="min-h-screen bg-bg-primary flex items-center justify-center p-4">
      {/* Background glow */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(0,212,255,0.06) 0%, transparent 70%)' }} />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.06) 0%, transparent 70%)' }} />
      </div>

      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-cyan to-brand-purple flex items-center justify-center font-bold font-mono text-bg-primary text-lg mx-auto mb-3">
            CM
          </div>
          <h1 className="text-xl font-bold">CodeMaster OS</h1>
          <p className="text-sm text-text-muted mt-1">Sign in to continue your journey</p>
        </div>

        <div className="card">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-input"
                placeholder="rahul@example.com"
                value={form.email}
                onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                required
              />
            </div>
            <div>
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-input"
                placeholder="••••••••"
                value={form.password}
                onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary btn w-full justify-center mt-2 py-2.5 text-sm disabled:opacity-50"
            >
              {loading ? 'Signing in...' : 'Sign In →'}
            </button>
          </form>

          <div className="mt-4 pt-4 border-t border-border text-center text-xs text-text-muted">
            No account?{' '}
            <Link to="/register" className="text-brand-cyan hover:underline">Create one free</Link>
          </div>
        </div>

        {/* Demo hint */}
        <div className="mt-4 p-3 rounded-lg border border-border bg-bg-secondary text-center">
          <p className="text-[11px] text-text-muted mb-1">Demo credentials</p>
          <p className="text-xs font-mono text-text-secondary">admin@codemaster.dev / admin123</p>
        </div>
      </div>
    </div>
  )
}
