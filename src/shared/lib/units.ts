export type WeightUnit = 'kg' | 'lb'

const KG_TO_LB = 2.2046226218

export function kgToUnit(kg: number, unit: WeightUnit): number {
  const value = unit === 'kg' ? kg : kg * KG_TO_LB
  return Math.round(value * 10) / 10
}

export function unitToKg(value: number, unit: WeightUnit): number {
  return unit === 'kg' ? value : value / KG_TO_LB
}
