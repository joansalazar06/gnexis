import { Link } from 'react-router-dom'
import { seedExercises } from '../features/exercises/seedData'
import { listRoutines } from '../features/routines/routineStorage'
import { listSessions } from '../features/sessions/sessionStorage'
import { useWeightUnit } from '../features/settings/useWeightUnit'
import { kgToUnit } from '../shared/lib/units'

function computeStreak(sessionDates: string[]): number {
  const days = new Set(sessionDates.map((iso) => iso.slice(0, 10)))
  let streak = 0
  const cursor = new Date()
  while (days.has(cursor.toISOString().slice(0, 10))) {
    streak++
    cursor.setDate(cursor.getDate() - 1)
  }
  return streak
}

export default function HomePage() {
  const routines = listRoutines()
  const sessions = listSessions()
  const { weightUnit } = useWeightUnit()

  const streak = computeStreak(sessions.map((s) => s.date))

  const bestSet = sessions
    .flatMap((s) => s.entries.flatMap((e) => e.sets.map((set) => ({ ...set, exerciseId: e.exerciseId }))))
    .reduce<{ weight: number; exerciseId: string } | null>((best, set) => {
      if (!best || set.weight > best.weight) return { weight: set.weight, exerciseId: set.exerciseId }
      return best
    }, null)

  const nextRoutine = routines[0]

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold">Gnexis</h1>
      <p className="mt-2 text-gray-600 dark:text-gray-400">
        Tu entrenamiento personal: rutinas, registro de sesiones y progreso.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-gray-200 p-4 dark:border-gray-800">
          <p className="text-sm text-gray-500 dark:text-gray-400">Próxima rutina</p>
          <p className="mt-1 font-medium">{nextRoutine ? nextRoutine.name : 'Sin rutinas aún'}</p>
          <Link to="/rutinas" className="mt-2 inline-block text-sm text-blue-600 dark:text-blue-400">
            Ver rutinas
          </Link>
        </div>

        <div className="rounded-lg border border-gray-200 p-4 dark:border-gray-800">
          <p className="text-sm text-gray-500 dark:text-gray-400">Último récord personal</p>
          <p className="mt-1 font-medium">
            {bestSet
              ? `${seedExercises.find((e) => e.id === bestSet.exerciseId)?.name ?? bestSet.exerciseId} — ${kgToUnit(bestSet.weight, weightUnit)} ${weightUnit}`
              : 'Sin datos aún'}
          </p>
        </div>

        <div className="rounded-lg border border-gray-200 p-4 dark:border-gray-800">
          <p className="text-sm text-gray-500 dark:text-gray-400">Racha de entrenamientos</p>
          <p className="mt-1 font-medium">{streak} día(s) consecutivos</p>
        </div>
      </div>

      <Link
        to="/entrenar"
        className="mt-6 inline-block rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white dark:bg-white dark:text-gray-900"
      >
        Empezar a entrenar
      </Link>
    </div>
  )
}
