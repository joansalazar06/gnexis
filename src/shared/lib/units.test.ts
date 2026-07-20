import { describe, expect, it } from 'vitest'
import { kgToUnit, unitToKg } from './units'

describe('units', () => {
  it('kgToUnit en kg no cambia el valor', () => {
    expect(kgToUnit(100, 'kg')).toBe(100)
  })

  it('convierte kg a lb', () => {
    expect(kgToUnit(100, 'lb')).toBeCloseTo(220.5, 1)
  })

  it('unitToKg revierte la conversión de lb a kg', () => {
    const kg = 100
    const lb = kgToUnit(kg, 'lb')

    expect(unitToKg(lb, 'lb')).toBeCloseTo(kg, 0)
  })
})
