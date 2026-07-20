import { useMemo, useState } from 'react'
import { seedExercises } from './seedData'

const muscleGroups = ['Todos', ...new Set(seedExercises.map((e) => e.muscleGroup))]

export default function ExerciseLibraryPage() {
  const [search, setSearch] = useState('')
  const [muscleGroup, setMuscleGroup] = useState('Todos')

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase()
    return seedExercises.filter((exercise) => {
      const matchesGroup = muscleGroup === 'Todos' || exercise.muscleGroup === muscleGroup
      const matchesSearch = exercise.name.toLowerCase().includes(query)
      return matchesGroup && matchesSearch
    })
  }, [search, muscleGroup])

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold">Ejercicios</h1>

      <input
        type="text"
        placeholder="Buscar ejercicio..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mt-4 w-full max-w-sm rounded-md border border-gray-300 px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900"
      />

      <div className="mt-3 flex flex-wrap gap-2">
        {muscleGroups.map((group) => (
          <button
            key={group}
            type="button"
            onClick={() => setMuscleGroup(group)}
            className={`rounded-full px-3 py-1 text-sm ${
              muscleGroup === group
                ? 'bg-gray-900 text-white dark:bg-white dark:text-gray-900'
                : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'
            }`}
          >
            {group}
          </button>
        ))}
      </div>

      <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((exercise) => (
          <li
            key={exercise.id}
            className="rounded-lg border border-gray-200 p-3 dark:border-gray-800"
          >
            <p className="font-medium">{exercise.name}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {exercise.muscleGroup} · {exercise.equipment}
            </p>
          </li>
        ))}
      </ul>

      {filtered.length === 0 && (
        <p className="mt-6 text-sm text-gray-500 dark:text-gray-400">
          No se encontraron ejercicios.
        </p>
      )}
    </div>
  )
}
