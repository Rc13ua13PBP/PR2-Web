import type { TaskStats } from '../types'

interface StatsProps {
  stats: TaskStats
}

/** Лічильники — похідні дані: обчислюються з tasks, а не зберігаються окремо в стані. */
export function Stats({ stats }: StatsProps) {
  return (
    <p className="stats">
      Усього: <strong>{stats.total}</strong> · Виконано: <strong>{stats.done}</strong> · Залишилось:{' '}
      <strong>{stats.left}</strong>
    </p>
  )
}
