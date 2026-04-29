import TaskItem from './TaskItem'
import { useSelector } from 'react-redux'
import { selectFilteredTasks } from '../redux/tasksSlice.js'

type Task = {
  id: string
  title: string
  priority?: 'low' | 'medium' | 'high'
  completed: boolean
}

type Filter = 'all' | 'high' | 'medium' | 'low'

type RootState = {
  tasks: {
    tasks: Task[]
    filter: Filter
  }
}

type Props = {
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onEdit: (
    id: string,
    title: string,
    priority?: 'low' | 'medium' | 'high',
  ) => void
}

export default function TaskList({ onToggle, onDelete, onEdit }: Props) {
  const visibleTasks = useSelector((s: RootState) => selectFilteredTasks(s) as Task[])

  if (visibleTasks.length === 0) {
    return <p className="emptyState">No tasks match this filter.</p>
  }

  return (
    <ul className="taskList">
      {visibleTasks.map((t) => (
        <TaskItem
          key={t.id}
          id={t.id}
          title={t.title}
          priority={t.priority}
          completed={t.completed}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  )
}
