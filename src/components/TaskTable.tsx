import { memo } from 'react'
import type { Task } from '../types'

interface TaskTableProps {
  tasks: Task[]
  onToggle: (id: string) => void
  onRemove: (id: string) => void
}

const timeFormat = new Intl.DateTimeFormat('uk-UA', { hour: '2-digit', minute: '2-digit' })

export const TaskTable = memo(function TaskTable({ tasks, onToggle, onRemove }: TaskTableProps) {
  if (tasks.length === 0) {
    return (
      <p role="status" className="empty">
        Завдань поки немає. Додайте перше!
      </p>
    )
  }

  return (
    <table className="tasks">
      <thead>
        <tr>
          <th scope="col">Готово</th>
          <th scope="col">Завдання</th>
          <th scope="col">Створено</th>
          <th scope="col">
            <span className="visually-hidden">Дії</span>
          </th>
        </tr>
      </thead>
      <tbody>
        {tasks.map((task) => (
          <tr key={task.id} className={task.done ? 'done' : undefined}>
            <td>
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => onToggle(task.id)}
                aria-label={`Позначити «${task.title}» як виконане`}
              />
            </td>
            <td className="title">{task.title}</td>
            <td>{timeFormat.format(task.createdAt)}</td>
            <td>
              <button
                className="danger"
                onClick={() => onRemove(task.id)}
                aria-label={`Видалити «${task.title}»`}
              >
                Видалити
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
})
