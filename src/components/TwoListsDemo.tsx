import { useState } from 'react'
import { useOnlineStatus } from '../hooks/useOnlineStatus'
import { useTasks } from '../hooks/useTasks'
import { TaskForm } from './TaskForm'

/**
 * Експеримент: два незалежні виклики useTasks().
 * Кожен виклик має власний стан — додавання в лівий список не змінює правий.
 * Відкривається за адресою /?demo. Тут же — перевірка очищення слухачів online/offline.
 * (окремі ключі сховища, щоб списки не перезаписували один одного в localStorage).
 */
/** Окремий компонент із useOnlineStatus — щоб перевірити, що після демонтування слухачі зникають. */
function NetworkProbe() {
  const online = useOnlineStatus()
  return <p>NetworkProbe змонтовано, мережа: {online ? 'є' : 'немає'}</p>
}

export function TwoListsDemo() {
  const [probe, setProbe] = useState(true)
  const left = useTasks('practice02.demo.left')
  const right = useTasks('practice02.demo.right')

  return (
    <section className="card" aria-labelledby="demo-title">
      <h2 id="demo-title">Два виклики useTasks()</h2>
      <div className="two-cols">
        {[
          { name: 'Список A', list: left },
          { name: 'Список B', list: right },
        ].map(({ name, list }) => (
          <div key={name}>
            <h3>
              {name}: {list.stats.total}
            </h3>
            <TaskForm onAdd={list.add} />
            <ul>
              {list.tasks.map((t) => (
                <li key={t.id}>{t.title}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <h3>Перевірка очищення слухачів</h3>
      {probe && <NetworkProbe />}
      <button className="secondary" onClick={() => setProbe((v) => !v)}>
        {probe ? 'Демонтувати NetworkProbe' : 'Змонтувати NetworkProbe'}
      </button>
    </section>
  )
}
