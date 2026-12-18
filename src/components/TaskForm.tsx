import { memo, useId, useState } from 'react'

interface TaskFormProps {
  onAdd: (title: string) => void
}

/**
 * Поле введення має локальний стан: під час набору перемальовується
 * лише TaskForm, а не весь App.
 */
export const TaskForm = memo(function TaskForm({ onAdd }: TaskFormProps) {
  const [title, setTitle] = useState('')
  const inputId = useId() // унікальний id, бо форм на сторінці може бути кілька
  const isEmpty = title.trim() === ''

  return (
    <form
      className="row"
      onSubmit={(e) => {
        e.preventDefault()
        if (isEmpty) return
        onAdd(title)
        setTitle('')
      }}
    >
      <label htmlFor={inputId} className="visually-hidden">
        Назва завдання
      </label>
      <input
        id={inputId}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Нове завдання"
        autoComplete="off"
      />
      <button type="submit" disabled={isEmpty}>
        Додати
      </button>
    </form>
  )
})
