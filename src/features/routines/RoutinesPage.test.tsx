import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { listRoutines, saveRoutine } from './routineStorage'
import RoutinesPage from './RoutinesPage'

describe('RoutinesPage - eliminar rutina', () => {
  it('elimina una rutina de la lista y del storage', async () => {
    saveRoutine({ id: '1', name: 'Día de pierna', exercises: [] })
    const user = userEvent.setup()
    render(
      <MemoryRouter>
        <RoutinesPage />
      </MemoryRouter>,
    )

    expect(screen.getByText('Día de pierna')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Eliminar' }))

    expect(screen.queryByText('Día de pierna')).not.toBeInTheDocument()
    expect(listRoutines()).toHaveLength(0)
  })
})
