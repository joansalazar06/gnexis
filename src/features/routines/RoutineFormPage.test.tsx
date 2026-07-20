import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { listRoutines } from './routineStorage'
import RoutineFormPage from './RoutineFormPage'

function renderNewRoutineForm() {
  return render(
    <MemoryRouter initialEntries={['/rutinas/nueva']}>
      <Routes>
        <Route path="/rutinas" element={<div>rutinas</div>} />
        <Route path="/rutinas/:id" element={<RoutineFormPage />} />
      </Routes>
    </MemoryRouter>,
  )
}

describe('RoutineFormPage - crear rutina', () => {
  it('guarda una rutina nueva con el ejercicio agregado', async () => {
    const user = userEvent.setup()
    renderNewRoutineForm()

    await user.type(screen.getByPlaceholderText('Ej. Día de pierna'), 'Día de pierna')
    await user.click(screen.getByRole('button', { name: 'Añadir' }))
    await user.click(screen.getByRole('button', { name: 'Guardar rutina' }))

    const routines = listRoutines()
    expect(routines).toHaveLength(1)
    expect(routines[0].name).toBe('Día de pierna')
    expect(routines[0].exercises).toHaveLength(1)
  })

  it('no guarda una rutina sin nombre', async () => {
    const user = userEvent.setup()
    renderNewRoutineForm()

    await user.click(screen.getByRole('button', { name: 'Guardar rutina' }))

    expect(listRoutines()).toHaveLength(0)
  })
})
