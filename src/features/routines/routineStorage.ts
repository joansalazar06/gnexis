import { loadCollection, removeItem, upsertItem } from '../../shared/lib/storage'
import type { Routine } from './types'

const STORE_NAME = 'routines'

export function listRoutines(): Routine[] {
  return loadCollection<Routine>(STORE_NAME)
}

export function getRoutine(id: string): Routine | undefined {
  return listRoutines().find((r) => r.id === id)
}

export function saveRoutine(routine: Routine): void {
  upsertItem(STORE_NAME, routine)
}

export function deleteRoutine(id: string): void {
  removeItem(STORE_NAME, id)
}
