import { useId, useState } from 'react'

type Props = {
  id: string
  title: string
  priority?: 'low' | 'medium' | 'high'
  completed: boolean
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onEdit: (
    id: string,
    title: string,
    priority?: 'low' | 'medium' | 'high',
  ) => void
}

export default function TaskItem({
  id,
  title,
  priority = 'medium',
  completed,
  onToggle,
  onDelete,
  onEdit,
}: Props) {
  const titleInputId = useId()
  const [isEditing, setIsEditing] = useState(false)
  const [draftTitle, setDraftTitle] = useState(title)
  const [draftPriority, setDraftPriority] = useState(priority)

  const save = () => {
    const trimmed = draftTitle.trim()
    if (!trimmed) return
    onEdit(id, trimmed, draftPriority)
    setIsEditing(false)
  }

  const startEditing = () => {
    setDraftTitle(title)
    setDraftPriority(priority)
    setIsEditing(true)
  }

  const cancelEditing = () => {
    setDraftTitle(title)
    setDraftPriority(priority)
    setIsEditing(false)
  }

  return (
    <li className={completed ? 'taskItem taskDone' : 'taskItem'}>
      <label className="taskLabel">
        <input
          type="checkbox"
          checked={completed}
          onChange={() => onToggle(id)}
          aria-label={
            completed ? `Mark ${title} as active` : `Mark ${title} as completed`
          }
        />
        {isEditing ? (
          <span className="taskEdit">
            <label className="srOnly" htmlFor={titleInputId}>
              Edit task title
            </label>
            <input
              id={titleInputId}
              className="taskEditInput"
              value={draftTitle}
              onChange={(e) => setDraftTitle(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') save()
                if (e.key === 'Escape') setIsEditing(false)
              }}
              autoComplete="off"
            />
            <select
              className="taskEditSelect"
              value={draftPriority}
              onChange={(e) =>
                setDraftPriority(e.target.value as 'low' | 'medium' | 'high')
              }
              aria-label="Priority"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </span>
        ) : (
          <span className="taskTitle">
            {title}
            <span className="priorityBadge" data-priority={priority}>
              {priority}
            </span>
          </span>
        )}
      </label>

      <span className="rowActions">
        {isEditing ? (
          <>
            <button type="button" className="ghostBtn" onClick={save}>
              Save
            </button>
            <button
              type="button"
              className="ghostBtn"
              onClick={cancelEditing}
            >
              Cancel
            </button>
          </>
        ) : (
          <button
            type="button"
            className="ghostBtn"
            onClick={startEditing}
            aria-label={`Edit ${title}`}
          >
            Edit
          </button>
        )}

        <button
          type="button"
          className="dangerBtn"
          onClick={() => onDelete(id)}
          aria-label={`Delete ${title}`}
        >
          Delete
        </button>
      </span>
    </li>
  )
}
