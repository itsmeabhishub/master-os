import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../utils/api'

export const submitQuizResult = createAsyncThunk(
  'quiz/submit',
  async ({ hub, topicId, score, answers }, { rejectWithValue }) => {
    try {
      const { data } = await api.post('/quiz/results', { hub, topicId, score, answers })
      return data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message)
    }
  }
)

export const fetchQuizHistory = createAsyncThunk(
  'quiz/history',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get('/quiz/results')
      return data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message)
    }
  }
)

const quizSlice = createSlice({
  name: 'quiz',
  initialState: {
    // answers[hub_topicIndex_questionIndex] = selectedOption
    answers:  {},
    revealed: {},
    results:  [],
    loading:  false,
    error:    null,
  },
  reducers: {
    setAnswer(state, { payload: { key, value } }) {
      state.answers[key]  = value
      state.revealed[key] = true
    },
    resetQuiz(state, { payload: hub }) {
      // Clear all answers for a hub
      const prefix = hub + '_'
      for (const key of Object.keys(state.answers)) {
        if (key.startsWith(prefix)) {
          delete state.answers[key]
          delete state.revealed[key]
        }
      }
    },
    clearAllAnswers(state) {
      state.answers  = {}
      state.revealed = {}
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitQuizResult.fulfilled, (s, { payload }) => {
        s.results.unshift(payload)
      })
      .addCase(fetchQuizHistory.fulfilled, (s, { payload }) => {
        s.results = payload
      })
  },
})

export const { setAnswer, resetQuiz, clearAllAnswers } = quizSlice.actions

export const selectQuizAnswers  = (s) => s.quiz.answers
export const selectQuizRevealed = (s) => s.quiz.revealed
export const selectQuizResults  = (s) => s.quiz.results

export default quizSlice.reducer
