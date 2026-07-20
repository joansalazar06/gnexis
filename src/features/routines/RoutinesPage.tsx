import { useState } from 'react'
import { Link } from 'react-router-dom'
import { seedExercises } from '../exercises/seedData'
import { useWeightUnit } from '../settings/useWeightUnit'
import { kgToUnit } from '../../shared/lib/units'
import { deleteRoutine, listRoutines } from './routineStorage'

export default function RoutinesPage() {
  const [routines, setRoutines] = useState(listRoutines)
  const { weightUnit } = useWeightUnit()

  function handleDelete(id: string) {
    deleteRoutine(id)
    setRoutines(listRoutines())
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Rutinas</h1>
        <Link
          to="/rutinas/nueva"
          className="rounded-md bg-gray-900 px-3 py-2 text-sm font-medium text-white dark:bg-white dark:text-gray-900"
        >
          Nueva rutina
        </Link>
      </div>

      {routines.length === 0 && (
        <p className="mt-6 text-sm text-gray-500 dark:text-gray-400">
          Aún no tienes rutinas. Crea la primera.
        </p>
      )}

      <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {routines.map((routine) => (
          <li
            key={routine.id}
            className="rounded-lg border border-gray-200 p-4 dark:border-gray-800"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-medium">{routine.name}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {routine.exercises.length} ejercicio(s)
                </p>
              </div>
              <div className="flex gap-2 text-sm">
                <Link to={`/rutinas/${routine.id}`} className="text-blue-600 dark:text-blue-400">
                  Editar
                </Link>
                <button
                  type="button"
                  onClick={() => handleDelete(routine.id)}
                  className="text-red-600 dark:text-red-400"
                >
                  Eliminar
                </button>
              </div>
            </div>
            <ul className="mt-3 space-y-1 text-sm text-gray-600 dark:text-gray-400">
              {routine.exercises.map((re) => {
                const exercise = seedExercises.find((e) => e.id === re.exerciseId)
                return (
                  <li key={re.exerciseId}>
                    {exercise?.name ?? re.exerciseId} — {re.targetSets}x{re.targetReps}
                    {re.targetWeight ? ` @ ${kgToUnit(re.targetWeight, weightUnit)}${weightUnit}` : ''}
                  </li>
                )
              })}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  )
}
