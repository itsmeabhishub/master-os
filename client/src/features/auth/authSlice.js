import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../utils/api'

// ── Async thunks ──────────────────────────────────────────────────────────────

export const loginUser = createAsyncThunk(
  'auth/login',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const { data } = await api.post('/auth/login', { email, password })
      localStorage.setItem('cm_token', data.token)
      return data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Login failed')
    }
  }
)

export const registerUser = createAsyncThunk(
  'auth/register',
  async ({ name, email, password }, { rejectWithValue }) => {
    try {
      const { data } = await api.post('/auth/register', { name, email, password })
      localStorage.setItem('cm_token', data.token)
      return data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Registration failed')
    }
  }
)

export const fetchMe = createAsyncThunk(
  'auth/me',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get('/auth/me')
      return data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Session expired')
    }
  }
)

// ── Slice ─────────────────────────────────────────────────────────────────────

const initialState = {
  user:    null,
  token:   localStorage.getItem('cm_token') || null,
  loading: false,
  error:   null,
  initialized: false,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.user  = null
      state.token = null
      localStorage.removeItem('cm_token')
    },
    clearError(state) {
      state.error = null
    },
    setCredentials(state, { payload }) {
      state.user  = payload.user
      state.token = payload.token
    },
  },
  extraReducers: (builder) => {
    // Login
    builder
      .addCase(loginUser.pending,   (s) => { s.loading = true;  s.error = null })
      .addCase(loginUser.fulfilled, (s, { payload }) => {
        s.loading = false; s.user = payload.user; s.token = payload.token
      })
      .addCase(loginUser.rejected,  (s, { payload }) => { s.loading = false; s.error = payload })

    // Register
      .addCase(registerUser.pending,   (s) => { s.loading = true;  s.error = null })
      .addCase(registerUser.fulfilled, (s, { payload }) => {
        s.loading = false; s.user = payload.user; s.token = payload.token
      })
      .addCase(registerUser.rejected,  (s, { payload }) => { s.loading = false; s.error = payload })

    // Fetch me
      .addCase(fetchMe.pending,   (s) => { s.loading = true })
      .addCase(fetchMe.fulfilled, (s, { payload }) => {
        s.loading = false; s.user = payload; s.initialized = true
      })
      .addCase(fetchMe.rejected,  (s) => {
        s.loading = false; s.user = null; s.token = null
        s.initialized = true
        localStorage.removeItem('cm_token')
      })
  },
})

export const { logout, clearError, setCredentials } = authSlice.actions

// ── Selectors ─────────────────────────────────────────────────────────────────
export const selectAuth        = (s) => s.auth
export const selectUser        = (s) => s.auth.user
export const selectIsAdmin     = (s) => s.auth.user?.role === 'admin'
export const selectIsLoggedIn  = (s) => !!s.auth.token
export const selectAuthLoading = (s) => s.auth.loading

export default authSlice.reducer
