import { useState } from 'react'

/** Етап 1. Лічильник: знімок стану і функційна форма оновлення. */
export function Counter() {
  const [count, setCount] = useState(0)

  // «Наївно»: обидва виклики бачать той самий знімок count, тому результат +1.
  function addTwoNaive() {
    setCount(count + 1)
    setCount(count + 1)
    console.log('після setCount (наївно), count =', count) // старе значення
  }

  // Функційна форма: кожне оновлення отримує результат попереднього, тому +2.
  function addTwoFunctional() {
    setCount((c) => c + 1)
    setCount((c) => c + 1)
    console.log('після setCount (функційна форма), count =', count) // теж старе значення
  }

  return (
    <section className="card" aria-labelledby="counter-title">
      <h2 id="counter-title">Лічильник</h2>
      <p className="counter-value" aria-live="polite">
        {count}
      </p>
      <div className="row">
        <button onClick={() => setCount(count - 1)}>−1</button>
        <button onClick={() => setCount(count + 1)}>+1</button>
        <button onClick={addTwoNaive}>+2 (наївно)</button>
        <button onClick={addTwoFunctional}>+2 (функційна форма)</button>
        <button className="secondary" onClick={() => setCount(0)}>
          Скинути
        </button>
      </div>
    </section>
  )
}
