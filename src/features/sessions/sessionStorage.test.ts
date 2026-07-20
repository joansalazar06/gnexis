import { describe, expect, it } from 'vitest'
import { deleteSession, listSessions, saveSession } from './sessionStorage'

describe('sessionStorage', () => {
  it('ordena las sesiones de más reciente a más antigua', () => {
    saveSession({ id: '1', date: '2026-01-01T00:00:00.000Z', entries: [] })
    saveSession({ id: '2', date: '2026-03-01T00:00:00.000Z', entries: [] })

    expect(listSessions().map((s) => s.id)).toEqual(['2', '1'])
  })

  it('elimina una sesión', () => {
    saveSession({ id: '1', date: '2026-01-01T00:00:00.000Z', entries: [] })
    deleteSession('1')

    expect(listSessions()).toEqual([])
  })
})
