import { useCallback, useEffect, useMemo, useState } from 'react'
import type { Task, TaskStats } from '../types'

export const STORAGE_KEY = 'practice02.tasks'

/** Безпечне читання: зіпсований JSON або заборонене сховище не ламають застосунок. */
export function loadTasks(key: string = STORAGE_KEY): Task[] {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as Task[]) : []
  } catch {
    return []
  }
}

export interface UseTasksResult {
  tasks: Task[]
  add: (title: string) => void
  toggle: (id: string) => void
  remove: (id: string) => void
  clearDone: () => void
  stats: TaskStats
}

/**
 * Власний хук: уся логіка списку і збереження в localStorage.
 * Кожен виклик useTasks() має власний, незалежний стан.
 */
export function useTasks(storageKey: string = STORAGE_KEY): UseTasksResult {
  // Лінива ініціалізація: передаємо функцію, а не її результат, —
  // localStorage читається один раз, до першого рендеру.
  const [tasks, setTasks] = useState<Task[]>(() => loadTasks(storageKey))

  // Синхронізація зі сховищем після кожної зміни tasks.
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(tasks))
    } catch {
      /* сховище переповнене або недоступне — працюємо без збереження */
    }
  }, [storageKey, tasks])

  // useCallback: стабільні посилання на функції, щоб memo-компоненти
  // TaskForm і TaskTable не перемальовувались без потреби.
  const add = useCallback((title: string) => {
    const trimmed = title.trim()
    if (!trimmed) return
    setTasks((prev) => [
      ...prev,
      { id: crypto.randomUUID(), title: trimmed, done: false, createdAt: Date.now() },
    ])
  }, [])

  const toggle = useCallback((id: string) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  }, [])

  const remove = useCallback((id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const clearDone = useCallback(() => {
    setTasks((prev) => prev.filter((t) => !t.done))
  }, [])

  // useMemo: stats перераховується лише при зміні tasks і має стабільне посилання.
  const stats = useMemo<TaskStats>(() => {
    const done = tasks.filter((t) => t.done).length
    return { total: tasks.length, done, left: tasks.length - done }
  }, [tasks])

  return { tasks, add, toggle, remove, clearDone, stats }
}
