import { useState } from 'react'
import type { Task } from '../types'

/**
 * Етап 2 (тимчасовий). Увесь список в одному компоненті.
 * Усі оновлення — функційні, з новою копією масиву, без мутацій.
 * Після етапу 3 у App не використовується, залишено для звіту.
 */
export function TasksNaive() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [title, setTitle] = useState('')

  function add() {
    const trimmed = title.trim()
    if (!trimmed) return // порожня назва або самі пробіли
    setTasks((prev) => [
      ...prev,
      { id: crypto.randomUUID(), title: trimmed, done: false, createdAt: Date.now() },
    ])
    setTitle('')
  }

  function toggle(id: string) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  function remove(id: string) {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  return (
    <section className="card">
      <h2>Завдання (наївна версія)</h2>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          add()
        }}
      >
        <input value={title} onChange={(e) => setTitle(e.target.value)} />
        <button type="submit">Додати</button>
      </form>
      <ul>
        {tasks.map((t) => (
          <li key={t.id}>
            <input type="checkbox" checked={t.done} onChange={() => toggle(t.id)} />
            {t.title}
            <button onClick={() => remove(t.id)}>×</button>
          </li>
        ))}
      </ul>
    </section>
  )
}
