import { useState } from 'react'
import { load, save } from '../../shared/lib/storage'
import type { WeightUnit } from '../../shared/lib/units'

interface Settings {
  weightUnit: WeightUnit
}

const SETTINGS_KEY = 'settings'

function loadSettings(): Settings {
  return load<Settings>(SETTINGS_KEY, { weightUnit: 'kg' })
}

export function useWeightUnit() {
  const [weightUnit, setWeightUnitState] = useState(() => loadSettings().weightUnit)

  function setWeightUnit(unit: WeightUnit) {
    save(SETTINGS_KEY, { weightUnit: unit })
    setWeightUnitState(unit)
  }

  return { weightUnit, setWeightUnit }
}
