import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { listMetrics } from './metricStorage'
import MetricsPage from './MetricsPage'

describe('MetricsPage - mutaciones de peso corporal', () => {
  it('registra un peso corporal nuevo', async () => {
    const user = userEvent.setup()
    render(<MetricsPage />)

    await user.type(screen.getByLabelText(/Peso \(kg\)/), '80')
    await user.click(screen.getByRole('button', { name: 'Registrar' }))

    expect(listMetrics()).toHaveLength(1)
    expect(listMetrics()[0].weight).toBe(80)
    expect(await screen.findByText(/80 kg/)).toBeInTheDocument()
  })

  it('elimina una métrica existente', async () => {
    const user = userEvent.setup()
    render(<MetricsPage />)

    await user.type(screen.getByLabelText(/Peso \(kg\)/), '80')
    await user.click(screen.getByRole('button', { name: 'Registrar' }))
    await user.click(await screen.findByRole('button', { name: 'Eliminar' }))

    expect(listMetrics()).toHaveLength(0)
  })

  it('no registra sin peso', async () => {
    const user = userEvent.setup()
    render(<MetricsPage />)

    await user.click(screen.getByRole('button', { name: 'Registrar' }))

    expect(listMetrics()).toHaveLength(0)
  })
})
