import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { listSessions } from './sessionStorage'
import LoggerPage from './LoggerPage'

function renderLogger() {
  return render(
    <MemoryRouter initialEntries={['/entrenar']}>
      <Routes>
        <Route path="/entrenar" element={<LoggerPage />} />
        <Route path="/progreso" element={<div>progreso</div>} />
      </Routes>
    </MemoryRouter>,
  )
}

describe('LoggerPage - registrar sesión', () => {
  it('guarda una sesión libre con una serie registrada', async () => {
    const user = userEvent.setup()
    renderLogger()

    const [routineSelect] = screen.getAllByRole('combobox')
    await user.selectOptions(routineSelect, 'libre')
    await user.click(screen.getByRole('button', { name: 'Añadir' }))
    await user.click(screen.getByRole('button', { name: '+ agregar serie' }))
    await user.click(screen.getByRole('button', { name: 'Guardar sesión' }))

    const sessions = listSessions()
    expect(sessions).toHaveLength(1)
    expect(sessions[0].entries).toHaveLength(1)
    expect(sessions[0].entries[0].sets).toHaveLength(1)
  })

  it('no guarda una sesión sin series registradas', async () => {
    const user = userEvent.setup()
    renderLogger()

    const [routineSelect] = screen.getAllByRole('combobox')
    await user.selectOptions(routineSelect, 'libre')
    await user.click(screen.getByRole('button', { name: 'Añadir' }))
    await user.click(screen.getByRole('button', { name: 'Guardar sesión' }))

    expect(listSessions()).toHaveLength(0)
  })
})
