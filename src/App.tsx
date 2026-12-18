import { useState } from 'react'
import { Counter } from './components/Counter'
import { Stats } from './components/Stats'
import { TaskForm } from './components/TaskForm'
import { TaskTable } from './components/TaskTable'
import { Timer } from './components/Timer'
import { TwoListsDemo } from './components/TwoListsDemo'
import { useOnlineStatus } from './hooks/useOnlineStatus'
import { useTasks } from './hooks/useTasks'

const showTwoListsDemo = new URLSearchParams(location.search).has('demo')

export default function App() {
  // Увесь стан списку і його логіка — одним викликом власного хука.
  const { tasks, add, toggle, remove, clearDone, stats } = useTasks()
  const online = useOnlineStatus()
  const [showTimer, setShowTimer] = useState(true)

  return (
    <main className="app">
      <header className="app-header">
        <h1>Менеджер завдань</h1>
        <p className={online ? 'net net-on' : 'net net-off'} role="status">
          Мережа: {online ? 'є' : 'немає'}
        </p>
      </header>

      <section className="card" aria-labelledby="tasks-title">
        <h2 id="tasks-title">Завдання</h2>
        <TaskForm onAdd={add} />
        <Stats stats={stats} />
        <TaskTable tasks={tasks} onToggle={toggle} onRemove={remove} />
        <button className="secondary" onClick={clearDone} disabled={stats.done === 0}>
          Очистити виконані
        </button>
      </section>

      <Counter />

      <section className="card" aria-labelledby="timer-title">
        <h2 id="timer-title">Таймер</h2>
        {showTimer && <Timer />}
        <button className="secondary" onClick={() => setShowTimer((v) => !v)}>
          {showTimer ? 'Прибрати таймер' : 'Показати таймер'}
        </button>
      </section>

      {showTwoListsDemo && <TwoListsDemo />}
    </main>
  )
}
