import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { TaskForm } from './TaskForm'

describe('TaskForm', () => {
  it('кнопка «Додати» заблокована для порожнього вводу і пробілів', async () => {
    const user = userEvent.setup()
    render(<TaskForm onAdd={vi.fn()} />)
    const button = screen.getByRole('button', { name: 'Додати' })
    expect(button).toBeDisabled()
    await user.type(screen.getByLabelText('Назва завдання'), '   ')
    expect(button).toBeDisabled()
  })

  it('викликає onAdd і очищує поле після додавання', async () => {
    const user = userEvent.setup()
    const onAdd = vi.fn()
    render(<TaskForm onAdd={onAdd} />)
    const input = screen.getByLabelText('Назва завдання')
    await user.type(input, 'Нове завдання{Enter}')
    expect(onAdd).toHaveBeenCalledWith('Нове завдання')
    expect(input).toHaveValue('')
  })
})
