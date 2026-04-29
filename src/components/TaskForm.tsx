import { useId, useState, type FormEvent } from 'react'

type Props = {
  onAdd: (title: string, priority: 'low' | 'medium' | 'high') => void
}

export default function TaskForm({ onAdd }: Props) {
  const inputId = useId()
  const priorityId = useId()
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium')

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const trimmed = title.trim()
    if (!trimmed) return
    onAdd(trimmed, priority)
    setTitle('')
    setPriority('medium')
  }

  return (
    <form className="taskForm" onSubmit={submit}>
      <label className="srOnly" htmlFor={inputId}>
        New task
      </label>
      <input
        id={inputId}
        className="taskInput"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Add a task…"
        autoComplete="off"
      />
      <label className="srOnly" htmlFor={priorityId}>
        Priority
      </label>
      <select
        id={priorityId}
        className="taskPriority"
        value={priority}
        onChange={(e) => setPriority(e.target.value as 'low' | 'medium' | 'high')}
        aria-label="Priority"
      >
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>
      <button className="primaryBtn" type="submit">
        Add
      </button>
    </form>
  )
}
