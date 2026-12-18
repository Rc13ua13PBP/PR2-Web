import { act, renderHook } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { STORAGE_KEY, useTasks } from './useTasks'
import { tasksReducer } from './tasksReducer'
import { useTasksReducer } from './useTasksReducer'

describe('useTasks', () => {
  it('add додає завдання і ігнорує порожню назву', () => {
    const { result } = renderHook(() => useTasks())
    act(() => result.current.add('  Купити хліб  '))
    act(() => result.current.add('   '))
    expect(result.current.tasks).toHaveLength(1)
    expect(result.current.tasks[0]).toMatchObject({ title: 'Купити хліб', done: false })
  })

  it('toggle перемикає done, не змінюючи старий масив', () => {
    const { result } = renderHook(() => useTasks())
    act(() => result.current.add('Задача'))
    const before = result.current.tasks
    act(() => result.current.toggle(before[0].id))
    expect(result.current.tasks[0].done).toBe(true)
    expect(before[0].done).toBe(false) // незмінність: старий знімок не мутовано
    expect(result.current.stats).toEqual({ total: 1, done: 1, left: 0 })
  })

  it('remove і clearDone видаляють потрібні завдання', () => {
    const { result } = renderHook(() => useTasks())
    act(() => {
      result.current.add('A')
      result.current.add('B')
      result.current.add('C')
    })
    const [a, b] = result.current.tasks
    act(() => result.current.remove(a.id))
    act(() => result.current.toggle(b.id))
    act(() => result.current.clearDone())
    expect(result.current.tasks.map((t) => t.title)).toEqual(['C'])
  })

  it('зберігає список у localStorage (мокований) і читає його при старті', () => {
    const store: Record<string, string> = {}
    const mock = {
      getItem: vi.fn((k: string) => store[k] ?? null),
      setItem: vi.fn((k: string, v: string) => {
        store[k] = v
      }),
    }
    vi.stubGlobal('localStorage', mock)

    const first = renderHook(() => useTasks())
    act(() => first.result.current.add('Збережене завдання'))
    expect(mock.setItem).toHaveBeenLastCalledWith(STORAGE_KEY, expect.stringContaining('Збережене завдання'))

    const second = renderHook(() => useTasks())
    expect(second.result.current.tasks[0].title).toBe('Збережене завдання')
    vi.unstubAllGlobals()
  })

  it('зіпсований JSON у сховищі не ламає застосунок', () => {
    localStorage.setItem(STORAGE_KEY, '{не json')
    const { result } = renderHook(() => useTasks())
    expect(result.current.tasks).toEqual([])
  })

  it('два виклики хука мають незалежний стан', () => {
    const a = renderHook(() => useTasks('demo.a'))
    const b = renderHook(() => useTasks('demo.b'))
    act(() => a.result.current.add('Тільки в A'))
    expect(a.result.current.tasks).toHaveLength(1)
    expect(b.result.current.tasks).toHaveLength(0)
  })
})

describe('tasksReducer / useTasksReducer', () => {
  it('редуктор тестується без React: added → toggled → cleared', () => {
    let state = tasksReducer([], { type: 'added', title: 'X', id: '1', createdAt: 0 })
    state = tasksReducer(state, { type: 'toggled', id: '1' })
    expect(state[0].done).toBe(true)
    expect(tasksReducer(state, { type: 'cleared' })).toEqual([])
  })

  it('useTasksReducer має той самий інтерфейс, що й useTasks', () => {
    const { result } = renderHook(() => useTasksReducer())
    act(() => result.current.add('Через редуктор'))
    expect(result.current.stats).toEqual({ total: 1, done: 0, left: 1 })
  })
})
