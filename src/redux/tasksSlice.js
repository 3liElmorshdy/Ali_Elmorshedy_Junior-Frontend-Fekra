import { createSelector, createSlice, nanoid } from '@reduxjs/toolkit'

const initialState = {
  tasks: [],
  filter: 'all', // 'all' | 'high' | 'medium' | 'low'
}

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: {
      reducer(state, action) {
        state.tasks.unshift(action.payload)
      },
      prepare({ title, priority }) {
        return {
          payload: {
            id: nanoid(),
            title: String(title ?? '').trim(),
            priority:
              priority === 'low' || priority === 'medium' || priority === 'high'
                ? priority
                : 'medium', // 'low' | 'medium' | 'high'
            completed: false,
            createdAt: Date.now(),
          },
        }
      },
    },
    toggleComplete(state, action) {
      const id = action.payload
      const task = state.tasks.find((t) => t.id === id)
      if (task) task.completed = !task.completed
    },
    deleteTask(state, action) {
      const id = action.payload
      state.tasks = state.tasks.filter((t) => t.id !== id)
    },
    editTask(state, action) {
      const { id, title, priority } = action.payload || {}
      const task = state.tasks.find((t) => t.id === id)
      if (!task) return

      if (typeof title === 'string') {
        const trimmed = title.trim()
        if (trimmed) task.title = trimmed
      }

      if (priority === 'low' || priority === 'medium' || priority === 'high') {
        task.priority = priority
      }
    },
    clearCompleted(state) {
      state.tasks = state.tasks.filter((t) => !t.completed)
    },
    setFilter(state, action) {
      state.filter = action.payload
    },
  },
})

export const {
  addTask,
  toggleComplete,
  deleteTask,
  editTask,
  clearCompleted,
  setFilter,
} = tasksSlice.actions

export const selectAllTasks = (state) => state.tasks.tasks
export const selectFilter = (state) => state.tasks.filter

export const selectFilteredTasks = createSelector(
  [selectAllTasks, selectFilter],
  (allTasks, filter) => {
    if (filter === 'all') return allTasks
    return allTasks.filter((task) => (task.priority ?? 'medium') === filter)
  },
)

export default tasksSlice.reducer
