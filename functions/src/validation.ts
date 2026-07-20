import { HttpsError } from 'firebase-functions/v2/https'
import type { MetricInput, RoutineExercise, RoutineInput, SessionInput } from './types.js'

// Valida autenticación y devuelve el uid; lanza si no hay usuario logueado.
export function requireUid(uid: string | undefined): string {
  if (!uid) throw new HttpsError('unauthenticated', 'Debes iniciar sesión.')
  return uid
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0
}

function isPositiveInt(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value > 0
}

function isNonNegativeNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0
}

function invalid(message: string): never {
  throw new HttpsError('invalid-argument', message)
}

function validateRoutineExercise(raw: unknown): RoutineExercise {
  if (typeof raw !== 'object' || raw === null) invalid('Cada ejercicio debe ser un objeto.')
  const e = raw as Record<string, unknown>
  if (!isNonEmptyString(e.exerciseId)) invalid('exerciseId es requerido.')
  if (!isPositiveInt(e.targetSets)) invalid('targetSets debe ser un entero positivo.')
  if (!isPositiveInt(e.targetReps)) invalid('targetReps debe ser un entero positivo.')
  if (e.targetWeight !== undefined && !isNonNegativeNumber(e.targetWeight)) {
    invalid('targetWeight debe ser un número no negativo.')
  }
  return {
    exerciseId: e.exerciseId as string,
    targetSets: e.targetSets as number,
    targetReps: e.targetReps as number,
    targetWeight: e.targetWeight as number | undefined,
  }
}

export function validateRoutineInput(data: unknown): RoutineInput {
  if (typeof data !== 'object' || data === null) invalid('La rutina debe ser un objeto.')
  const d = data as Record<string, unknown>
  if (!isNonEmptyString(d.name)) invalid('El nombre de la rutina es requerido.')
  if (!Array.isArray(d.exercises)) invalid('exercises debe ser un arreglo.')
  return {
    name: (d.name as string).trim(),
    exercises: d.exercises.map(validateRoutineExercise),
  }
}

export function validateRoutineId(data: unknown): string {
  if (typeof data !== 'object' || data === null) invalid('Se requiere un id de rutina.')
  const d = data as Record<string, unknown>
  if (!isNonEmptyString(d.id)) invalid('id es requerido.')
  return d.id as string
}

export function validateSessionInput(data: unknown): SessionInput {
  if (typeof data !== 'object' || data === null) invalid('La sesión debe ser un objeto.')
  const d = data as Record<string, unknown>
  if (d.routineId !== undefined && !isNonEmptyString(d.routineId)) {
    invalid('routineId debe ser un string no vacío si se envía.')
  }
  if (!Array.isArray(d.entries) || d.entries.length === 0) {
    invalid('entries debe tener al menos un ejercicio registrado.')
  }
  const entries = d.entries.map((rawEntry) => {
    if (typeof rawEntry !== 'object' || rawEntry === null) invalid('Cada entry debe ser un objeto.')
    const entry = rawEntry as Record<string, unknown>
    if (!isNonEmptyString(entry.exerciseId)) invalid('exerciseId es requerido en cada entry.')
    if (!Array.isArray(entry.sets) || entry.sets.length === 0) {
      invalid('Cada entry debe tener al menos una serie.')
    }
    const sets = entry.sets.map((rawSet) => {
      if (typeof rawSet !== 'object' || rawSet === null) invalid('Cada serie debe ser un objeto.')
      const set = rawSet as Record<string, unknown>
      if (!isPositiveInt(set.reps)) invalid('reps debe ser un entero positivo.')
      if (!isNonNegativeNumber(set.weight)) invalid('weight debe ser un número no negativo.')
      if (set.rpe !== undefined && (typeof set.rpe !== 'number' || set.rpe < 1 || set.rpe > 10)) {
        invalid('rpe debe estar entre 1 y 10.')
      }
      return { reps: set.reps as number, weight: set.weight as number, rpe: set.rpe as number | undefined }
    })
    return { exerciseId: entry.exerciseId as string, sets }
  })
  return { routineId: d.routineId as string | undefined, entries }
}

export function validateMetricInput(data: unknown): MetricInput {
  if (typeof data !== 'object' || data === null) invalid('La métrica debe ser un objeto.')
  const d = data as Record<string, unknown>
  if (!isNonEmptyString(d.date)) invalid('date es requerido.')
  if (Number.isNaN(Date.parse(d.date as string))) invalid('date debe ser una fecha ISO válida.')
  if (!isNonNegativeNumber(d.weight) || (d.weight as number) <= 0) {
    invalid('weight debe ser un número mayor a 0.')
  }
  let measurements: Record<string, number> | undefined
  if (d.measurements !== undefined) {
    if (typeof d.measurements !== 'object' || d.measurements === null) {
      invalid('measurements debe ser un objeto de número por medida.')
    }
    measurements = {}
    for (const [key, value] of Object.entries(d.measurements as Record<string, unknown>)) {
      if (!isNonNegativeNumber(value)) invalid(`La medida "${key}" debe ser un número no negativo.`)
      measurements[key] = value as number
    }
  }
  return { date: d.date as string, weight: d.weight as number, measurements }
}
