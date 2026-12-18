import { useCallback, useEffect, useMemo, useReducer } from 'react'
import type { TaskStats } from '../types'
import { tasksReducer } from './tasksReducer'
import { loadTasks, STORAGE_KEY, type UseTasksResult } from './useTasks'

/**
 * Варіант useTasks на useReducer (той самий інтерфейс).
 * Щоб перемкнути App, достатньо замінити імпорт useTasks на useTasksReducer.
 */
export function useTasksReducer(storageKey: string = STORAGE_KEY): UseTasksResult {
  const [tasks, dispatch] = useReducer(tasksReducer, storageKey, loadTasks)

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(tasks))
    } catch {
      /* ігноруємо помилку сховища */
    }
  }, [storageKey, tasks])

  const add = useCallback(
    (title: string) =>
      dispatch({ type: 'added', title, id: crypto.randomUUID(), createdAt: Date.now() }),
    [],
  )
  const toggle = useCallback((id: string) => dispatch({ type: 'toggled', id }), [])
  const remove = useCallback((id: string) => dispatch({ type: 'removed', id }), [])
  const clearDone = useCallback(() => dispatch({ type: 'cleared' }), [])

  const stats = useMemo<TaskStats>(() => {
    const done = tasks.filter((t) => t.done).length
    return { total: tasks.length, done, left: tasks.length - done }
  }, [tasks])

  return { tasks, add, toggle, remove, clearDone, stats }
}
