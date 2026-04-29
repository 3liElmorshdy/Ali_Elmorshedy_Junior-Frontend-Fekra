import './App.css'

import { useDispatch, useSelector } from 'react-redux'
import FilterBar from './components/FilterBar'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import {
  addTask,
  deleteTask,
  editTask,
  setFilter,
  toggleComplete,
} from './redux/tasksSlice.js'

type Filter = 'all' | 'high' | 'medium' | 'low'

type Task = {
  id: string
  title: string
  priority?: 'low' | 'medium' | 'high'
  completed: boolean
  createdAt: number
}

type RootState = {
  tasks: {
    tasks: Task[]
    filter: Filter
  }
}

function App() {
  const dispatch = useDispatch()
  const filter = useSelector((s: RootState) => s.tasks.filter)

  return (
    <main className="page">
      <header className="header">
        <h1 className="title">Tasks</h1>
        <p className="subtitle">Add, complete, filter by priority, and edit tasks.</p>
      </header>

      <section className="card" aria-label="Task manager">
        <TaskForm
          onAdd={(title, priority) => dispatch(addTask({ title, priority }))}
        />

        <FilterBar filter={filter} onSetFilter={(f) => dispatch(setFilter(f))} />

        <TaskList
          onToggle={(id) => dispatch(toggleComplete(id))}
          onDelete={(id) => dispatch(deleteTask(id))}
          onEdit={(id, title, priority) => dispatch(editTask({ id, title, priority }))}
        />
      </section>
    </main>
  )
}

export default App
