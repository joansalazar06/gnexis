export interface LoggedSet {
  reps: number
  weight: number
  rpe?: number
}

export interface SessionEntry {
  exerciseId: string
  sets: LoggedSet[]
}

export interface WorkoutSession {
  id: string
  date: string
  routineId?: string
  entries: SessionEntry[]
}
