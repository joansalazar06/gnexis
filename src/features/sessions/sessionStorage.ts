import { loadCollection, removeItem, upsertItem } from '../../shared/lib/storage'
import type { WorkoutSession } from './types'

const STORE_NAME = 'sessions'

export function listSessions(): WorkoutSession[] {
  return loadCollection<WorkoutSession>(STORE_NAME).sort((a, b) => b.date.localeCompare(a.date))
}

export function saveSession(session: WorkoutSession): void {
  upsertItem(STORE_NAME, session)
}

export function deleteSession(id: string): void {
  removeItem(STORE_NAME, id)
}
