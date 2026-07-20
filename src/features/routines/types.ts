export interface RoutineExercise {
  exerciseId: string
  targetSets: number
  targetReps: number
  targetWeight?: number
}

export interface Routine {
  id: string
  name: string
  exercises: RoutineExercise[]
}
