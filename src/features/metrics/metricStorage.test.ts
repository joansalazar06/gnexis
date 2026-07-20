import { describe, expect, it } from 'vitest'
import { deleteMetric, listMetrics, saveMetric } from './metricStorage'

describe('metricStorage', () => {
  it('ordena las métricas de más reciente a más antigua', () => {
    saveMetric({ id: '1', date: '2026-01-01T00:00:00.000Z', weight: 80 })
    saveMetric({ id: '2', date: '2026-03-01T00:00:00.000Z', weight: 79 })

    expect(listMetrics().map((m) => m.id)).toEqual(['2', '1'])
  })

  it('elimina una métrica', () => {
    saveMetric({ id: '1', date: '2026-01-01T00:00:00.000Z', weight: 80 })
    deleteMetric('1')

    expect(listMetrics()).toEqual([])
  })
})
