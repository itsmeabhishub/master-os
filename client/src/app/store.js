import { configureStore } from '@reduxjs/toolkit'
import authReducer     from '../features/auth/authSlice'
import progressReducer from '../features/progress/progressSlice'
import topicsReducer   from '../features/topics/topicsSlice'
import quizReducer     from '../features/quiz/quizSlice'

export const store = configureStore({
  reducer: {
    auth:     authReducer,
    progress: progressReducer,
    topics:   topicsReducer,
    quiz:     quizReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['auth/setCredentials'],
      },
    }),
})

export default store
