import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../utils/api'

// ── Thunks ────────────────────────────────────────────────────────────────────

export const fetchTopics = createAsyncThunk(
  'topics/fetchAll',
  async (hub, { rejectWithValue }) => {
    try {
      const { data } = await api.get(`/topics?hub=${hub}`)
      return { hub, topics: data }
    } catch (err) {
      return rejectWithValue(err.response?.data?.message)
    }
  }
)

export const fetchTopicById = createAsyncThunk(
  'topics/fetchOne',
  async (id, { rejectWithValue }) => {
    try {
      const { data } = await api.get(`/topics/${id}`)
      return data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message)
    }
  }
)

export const createTopic = createAsyncThunk(
  'topics/create',
  async (topicData, { rejectWithValue }) => {
    try {
      const { data } = await api.post('/topics', topicData)
      return data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message)
    }
  }
)

export const updateTopic = createAsyncThunk(
  'topics/update',
  async ({ id, updates }, { rejectWithValue }) => {
    try {
      const { data } = await api.put(`/topics/${id}`, updates)
      return data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message)
    }
  }
)

export const deleteTopic = createAsyncThunk(
  'topics/delete',
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/topics/${id}`)
      return id
    } catch (err) {
      return rejectWithValue(err.response?.data?.message)
    }
  }
)

// ── Slice ─────────────────────────────────────────────────────────────────────

const topicsSlice = createSlice({
  name: 'topics',
  initialState: {
    byHub: { js: [], dsa: [], react: [] },
    current:   null,
    selectedIndex: 0,
    loading:   false,
    error:     null,
  },
  reducers: {
    setSelectedIndex(state, { payload }) {
      state.selectedIndex = payload
    },
    clearCurrent(state) {
      state.current = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTopics.pending,   (s) => { s.loading = true;  s.error = null })
      .addCase(fetchTopics.fulfilled, (s, { payload }) => {
        s.loading = false
        s.byHub[payload.hub] = payload.topics
      })
      .addCase(fetchTopics.rejected,  (s, { payload }) => { s.loading = false; s.error = payload })

      .addCase(fetchTopicById.fulfilled, (s, { payload }) => { s.current = payload })

      .addCase(createTopic.fulfilled, (s, { payload }) => {
        s.byHub[payload.hub]?.push(payload)
      })
      .addCase(updateTopic.fulfilled, (s, { payload }) => {
        const hub = payload.hub
        const idx = s.byHub[hub]?.findIndex(t => t._id === payload._id)
        if (idx !== -1) s.byHub[hub][idx] = payload
        if (s.current?._id === payload._id) s.current = payload
      })
      .addCase(deleteTopic.fulfilled, (s, { payload: id }) => {
        for (const hub of ['js', 'dsa', 'react']) {
          s.byHub[hub] = s.byHub[hub].filter(t => t._id !== id)
        }
      })
  },
})

export const { setSelectedIndex, clearCurrent } = topicsSlice.actions

export const selectTopicsByHub    = (hub) => (s) => s.topics.byHub[hub] || []
export const selectCurrentTopic   = (s) => s.topics.current
export const selectSelectedIndex  = (s) => s.topics.selectedIndex
export const selectTopicsLoading  = (s) => s.topics.loading

export default topicsSlice.reducer
