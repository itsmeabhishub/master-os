import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { registerUser, clearError, selectAuth } from '../../features/auth/authSlice'
import toast from 'react-hot-toast'

export default function Register() {
  const dispatch  = useDispatch()
  const navigate  = useNavigate()
  const { loading, error, token } = useSelector(selectAuth)
  const [form, setForm] = useState({ name: '', email: '', password: '' })

  useEffect(() => { if (token) navigate('/dashboard') }, [token, navigate])
  useEffect(() => { if (error) toast.error(error) }, [error])

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(clearError())
    dispatch(registerUser(form))
  }

  return (
    <div className="min-h-screen bg-bg-primary flex items-center justify-center p-4">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(0,212,255,0.06) 0%, transparent 70%)' }} />
      </div>

      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-cyan to-brand-purple flex items-center justify-center font-bold font-mono text-bg-primary text-lg mx-auto mb-3">CM</div>
          <h1 className="text-xl font-bold">Create Account</h1>
          <p className="text-sm text-text-muted mt-1">Start your 60-day frontend journey</p>
        </div>

        <div className="card">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="form-label">Full Name</label>
              <input type="text" className="form-input" placeholder="Rahul Sharma"
                value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
            </div>
            <div>
              <label className="form-label">Email</label>
              <input type="email" className="form-input" placeholder="rahul@example.com"
                value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required />
            </div>
            <div>
              <label className="form-label">Password</label>
              <input type="password" className="form-input" placeholder="Min. 8 characters"
                value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} required minLength={8} />
            </div>
            <button type="submit" disabled={loading}
              className="btn-primary btn w-full justify-center py-2.5 text-sm disabled:opacity-50">
              {loading ? 'Creating account...' : 'Start Learning →'}
            </button>
          </form>
          <div className="mt-4 pt-4 border-t border-border text-center text-xs text-text-muted">
            Already have an account?{' '}
            <Link to="/login" className="text-brand-cyan hover:underline">Sign in</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
