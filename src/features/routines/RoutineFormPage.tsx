import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { seedExercises } from '../exercises/seedData'
import { useWeightUnit } from '../settings/useWeightUnit'
import { kgToUnit, unitToKg } from '../../shared/lib/units'
import { getRoutine, saveRoutine } from './routineStorage'
import type { RoutineExercise } from './types'

export default function RoutineFormPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { weightUnit } = useWeightUnit()
  const isEditing = Boolean(id) && id !== 'nueva'
  const existing = isEditing ? getRoutine(id!) : undefined

  const [name, setName] = useState(existing?.name ?? '')
  const [exercises, setExercises] = useState<RoutineExercise[]>(existing?.exercises ?? [])
  const [exerciseToAdd, setExerciseToAdd] = useState(seedExercises[0].id)

  function addExercise() {
    if (exercises.some((e) => e.exerciseId === exerciseToAdd)) return
    setExercises([...exercises, { exerciseId: exerciseToAdd, targetSets: 3, targetReps: 10 }])
  }

  function updateExercise(exerciseId: string, patch: Partial<RoutineExercise>) {
    setExercises(exercises.map((e) => (e.exerciseId === exerciseId ? { ...e, ...patch } : e)))
  }

  function removeExercise(exerciseId: string) {
    setExercises(exercises.filter((e) => e.exerciseId !== exerciseId))
  }

  function handleSave() {
    if (!name.trim()) return
    saveRoutine({
      id: existing?.id ?? crypto.randomUUID(),
      name: name.trim(),
      exercises,
    })
    navigate('/rutinas')
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold">{isEditing ? 'Editar rutina' : 'Nueva rutina'}</h1>

      <label className="mt-4 block text-sm font-medium">Nombre</label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Ej. Día de pierna"
        className="mt-1 w-full max-w-sm rounded-md border border-gray-300 px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900"
      />

      <div className="mt-6 flex items-end gap-2">
        <div>
          <label className="block text-sm font-medium">Agregar ejercicio</label>
          <select
            value={exerciseToAdd}
            onChange={(e) => setExerciseToAdd(e.target.value)}
            className="mt-1 rounded-md border border-gray-300 px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900"
          >
            {seedExercises.map((ex) => (
              <option key={ex.id} value={ex.id}>
                {ex.name}
              </option>
            ))}
          </select>
        </div>
        <button
          type="button"
          onClick={addExercise}
          className="rounded-md bg-gray-100 px-3 py-2 text-sm dark:bg-gray-800"
        >
          Añadir
        </button>
      </div>

      <ul className="mt-6 space-y-3">
        {exercises.map((re) => {
          const exercise = seedExercises.find((e) => e.id === re.exerciseId)
          return (
            <li
              key={re.exerciseId}
              className="flex flex-wrap items-center gap-3 rounded-lg border border-gray-200 p-3 dark:border-gray-800"
            >
              <span className="font-medium">{exercise?.name ?? re.exerciseId}</span>

              <label className="text-sm text-gray-500">
                Series
                <input
                  type="number"
                  min={1}
                  value={re.targetSets}
                  onChange={(e) =>
                    updateExercise(re.exerciseId, { targetSets: Number(e.target.value) })
                  }
                  className="ml-1 w-16 rounded-md border border-gray-300 px-2 py-1 dark:border-gray-700 dark:bg-gray-900"
                />
              </label>

              <label className="text-sm text-gray-500">
                Reps
                <input
                  type="number"
                  min={1}
                  value={re.targetReps}
                  onChange={(e) =>
                    updateExercise(re.exerciseId, { targetReps: Number(e.target.value) })
                  }
                  className="ml-1 w-16 rounded-md border border-gray-300 px-2 py-1 dark:border-gray-700 dark:bg-gray-900"
                />
              </label>

              <label className="text-sm text-gray-500">
                Peso ({weightUnit})
                <input
                  type="number"
                  min={0}
                  value={re.targetWeight !== undefined ? kgToUnit(re.targetWeight, weightUnit) : ''}
                  onChange={(e) =>
                    updateExercise(re.exerciseId, {
                      targetWeight: e.target.value
                        ? unitToKg(Number(e.target.value), weightUnit)
                        : undefined,
                    })
                  }
                  className="ml-1 w-20 rounded-md border border-gray-300 px-2 py-1 dark:border-gray-700 dark:bg-gray-900"
                />
              </label>

              <button
                type="button"
                onClick={() => removeExercise(re.exerciseId)}
                className="ml-auto text-sm text-red-600 dark:text-red-400"
              >
                Quitar
              </button>
            </li>
          )
        })}
      </ul>

      <div className="mt-6 flex gap-2">
        <button
          type="button"
          onClick={handleSave}
          className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white dark:bg-white dark:text-gray-900"
        >
          Guardar rutina
        </button>
        <button
          type="button"
          onClick={() => navigate('/rutinas')}
          className="rounded-md bg-gray-100 px-4 py-2 text-sm dark:bg-gray-800"
        >
          Cancelar
        </button>
      </div>
    </div>
  )
}
