import { describe, expect, it } from 'vitest'
import { deleteRoutine, getRoutine, listRoutines, saveRoutine } from './routineStorage'

describe('routineStorage', () => {
  it('empieza vacío', () => {
    expect(listRoutines()).toEqual([])
  })

  it('guarda y lista una rutina nueva', () => {
    saveRoutine({ id: '1', name: 'Día de pierna', exercises: [] })

    expect(listRoutines()).toHaveLength(1)
    expect(getRoutine('1')?.name).toBe('Día de pierna')
  })

  it('actualiza una rutina existente en vez de duplicarla', () => {
    saveRoutine({ id: '1', name: 'Día de pierna', exercises: [] })
    saveRoutine({ id: '1', name: 'Pierna actualizada', exercises: [] })

    expect(listRoutines()).toHaveLength(1)
    expect(getRoutine('1')?.name).toBe('Pierna actualizada')
  })

  it('elimina una rutina', () => {
    saveRoutine({ id: '1', name: 'Día de pierna', exercises: [] })
    deleteRoutine('1')

    expect(listRoutines()).toEqual([])
  })
})
