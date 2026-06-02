import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../utils/api'

export const fetchProgress = createAsyncThunk('progress/fetch', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/progress')
    return data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

export const markTopicDone = createAsyncThunk(
  'progress/markDone',
  async ({ topicId, hub }, { rejectWithValue }) => {
    try {
      const { data } = await api.post('/progress/topic', { topicId, hub, status: 'completed' })
      return data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message)
    }
  }
)

export const updateDayProgress = createAsyncThunk(
  'progress/updateDay',
  async ({ day, tasksCompleted }, { rejectWithValue }) => {
    try {
      const { data } = await api.post('/progress/day', { day, tasksCompleted })
      return data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message)
    }
  }
)

export const logStudySession = createAsyncThunk(
  'progress/logSession',
  async ({ minutes, hub }, { rejectWithValue }) => {
    try {
      const { data } = await api.post('/progress/session', { minutes, hub })
      return data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message)
    }
  }
)

const progressSlice = createSlice({
  name: 'progress',
  initialState: {
    streak:        0,
    totalHours:    0,
    weeklyHours:   [0, 0, 0, 0, 0, 0, 0],
    currentDay:    1,
    js: {
      completed: [],
      total:     24,
    },
    dsa: {
      completed: [],
      total:     19,
    },
    react: {
      completed: [],
      total:     25,
    },
    dayProgress:   {},
    achievements:  [],
    quizScores:    [],
    loading:       false,
    error:         null,
  },
  reducers: {
    setLocalProgress(state, { payload }) {
      Object.assign(state, payload)
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProgress.fulfilled, (s, { payload }) => {
        Object.assign(s, payload)
        s.loading = false
      })
      .addCase(fetchProgress.pending,  (s) => { s.loading = true })
      .addCase(fetchProgress.rejected, (s, { payload }) => { s.loading = false; s.error = payload })

      .addCase(markTopicDone.fulfilled, (s, { payload }) => {
        const { hub, topicId } = payload
        if (!s[hub].completed.includes(topicId)) {
          s[hub].completed.push(topicId)
        }
      })

      .addCase(updateDayProgress.fulfilled, (s, { payload }) => {
        s.dayProgress[payload.day] = payload
      })

      .addCase(logStudySession.fulfilled, (s, { payload }) => {
        s.totalHours  = payload.totalHours
        s.weeklyHours = payload.weeklyHours
        s.streak      = payload.streak
      })
  },
})

export const { setLocalProgress } = progressSlice.actions

// Selectors
export const selectProgress     = (s) => s.progress
export const selectStreak       = (s) => s.progress.streak
export const selectTotalHours   = (s) => s.progress.totalHours
export const selectWeeklyHours  = (s) => s.progress.weeklyHours
export const selectCurrentDay   = (s) => s.progress.currentDay
export const selectHubProgress  = (hub) => (s) => s.progress[hub]
export const selectOverallPct   = (s) => {
  const { js, dsa, react } = s.progress
  const done  = js.completed.length + dsa.completed.length + react.completed.length
  const total = js.total + dsa.total + react.total
  return Math.round((done / total) * 100)
}

export default progressSlice.reducer
