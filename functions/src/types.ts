export interface RoutineExercise {
  exerciseId: string
  targetSets: number
  targetReps: number
  targetWeight?: number
}

export interface RoutineInput {
  name: string
  exercises: RoutineExercise[]
}

export interface LoggedSet {
  reps: number
  weight: number
  rpe?: number
}

export interface SessionEntry {
  exerciseId: string
  sets: LoggedSet[]
}

export interface SessionInput {
  routineId?: string
  entries: SessionEntry[]
}

export interface MetricInput {
  date: string
  weight: number
  measurements?: Record<string, number>
}
