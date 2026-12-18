import { useEffect, useState } from 'react'

/**
 * Етап 6. Таймер з функцією очищення.
 *
 * Версія 1 (з помилкою) була без return:
 *   useEffect(() => {
 *     setInterval(() => setSeconds((s) => s + 1), 1000)
 *   }, [])
 * У StrictMode ефект виконується двічі (монтування → демонтування → монтування),
 * тому працювали два інтервали і секунди йшли подвійно.
 */
export function Timer() {
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(id) // очищення: зупиняємо інтервал
  }, [])

  return (
    <p className="timer">
      Минуло секунд: <strong>{seconds}</strong>
    </p>
  )
}
