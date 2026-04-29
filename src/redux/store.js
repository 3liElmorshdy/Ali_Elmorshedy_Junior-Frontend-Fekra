import { configureStore } from '@reduxjs/toolkit'
import tasksReducer from './tasksSlice'

const STORAGE_KEY = 'tasks'

function loadTasksState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return undefined
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return undefined
    return parsed
  } catch {
    return undefined
  }
}

export const store = configureStore({
  reducer: {
    tasks: tasksReducer,
  },
  preloadedState: (() => {
    const tasks = loadTasksState()
    return tasks ? { tasks } : undefined
  })(),
})

store.subscribe(() => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store.getState().tasks))
  } catch {
    // ignore quota / unavailable storage
  }
})
