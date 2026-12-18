import type { Task } from '../types'

/** Підвищена складність («Добре»): ті самі операції у вигляді редуктора. */
export type TasksAction =
  | { type: 'added'; title: string; id: string; createdAt: number }
  | { type: 'toggled'; id: string }
  | { type: 'removed'; id: string }
  | { type: 'cleared' }

/**
 * Чиста функція: (стан, дія) → новий стан.
 * Не залежить від React, тому тестується звичайними викликами без рендеру.
 */
export function tasksReducer(state: Task[], action: TasksAction): Task[] {
  switch (action.type) {
    case 'added': {
      const title = action.title.trim()
      if (!title) return state
      return [...state, { id: action.id, title, done: false, createdAt: action.createdAt }]
    }
    case 'toggled':
      return state.map((t) => (t.id === action.id ? { ...t, done: !t.done } : t))
    case 'removed':
      return state.filter((t) => t.id !== action.id)
    case 'cleared':
      return state.filter((t) => !t.done)
  }
}
