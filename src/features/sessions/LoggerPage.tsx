import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { seedExercises } from '../exercises/seedData'
import { listRoutines } from '../routines/routineStorage'
import { useWeightUnit } from '../settings/useWeightUnit'
import { kgToUnit, unitToKg } from '../../shared/lib/units'
import { saveSession } from './sessionStorage'
import type { LoggedSet, SessionEntry } from './types'

const FREE_SESSION = 'libre'

export default function LoggerPage() {
  const navigate = useNavigate()
  const routines = listRoutines()
  const { weightUnit } = useWeightUnit()

  const [routineId, setRoutineId] = useState('')
  const [entries, setEntries] = useState<SessionEntry[]>([])
  const [exerciseToAdd, setExerciseToAdd] = useState(seedExercises[0].id)

  function startRoutine(selected: string) {
    setRoutineId(selected)
    if (selected === FREE_SESSION || selected === '') {
      setEntries([])
      return
    }
    const routine = routines.find((r) => r.id === selected)
    setEntries(routine?.exercises.map((re) => ({ exerciseId: re.exerciseId, sets: [] })) ?? [])
  }

  function addExerciseEntry() {
    if (entries.some((e) => e.exerciseId === exerciseToAdd)) return
    setEntries([...entries, { exerciseId: exerciseToAdd, sets: [] }])
  }

  function addSet(exerciseId: string) {
    setEntries(
      entries.map((e) =>
        e.exerciseId === exerciseId
          ? { ...e, sets: [...e.sets, { reps: 10, weight: 0 }] }
          : e,
      ),
    )
  }

  function updateSet(exerciseId: string, index: number, patch: Partial<LoggedSet>) {
    setEntries(
      entries.map((e) =>
        e.exerciseId === exerciseId
          ? { ...e, sets: e.sets.map((s, i) => (i === index ? { ...s, ...patch } : s)) }
          : e,
      ),
    )
  }

  function removeSet(exerciseId: string, index: number) {
    setEntries(
      entries.map((e) =>
        e.exerciseId === exerciseId
          ? { ...e, sets: e.sets.filter((_, i) => i !== index) }
          : e,
      ),
    )
  }

  function handleSave() {
    const entriesWithSets = entries.filter((e) => e.sets.length > 0)
    if (entriesWithSets.length === 0) return
    saveSession({
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
      routineId: routineId && routineId !== FREE_SESSION ? routineId : undefined,
      entries: entriesWithSets,
    })
    navigate('/progreso')
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold">Entrenar</h1>

      <label className="mt-4 block text-sm font-medium">Rutina</label>
      <select
        value={routineId}
        onChange={(e) => startRoutine(e.target.value)}
        className="mt-1 rounded-md border border-gray-300 px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900"
      >
        <option value="" disabled>
          Elige una rutina o empieza libre
        </option>
        <option value={FREE_SESSION}>Entrenamiento libre</option>
        {routines.map((r) => (
          <option key={r.id} value={r.id}>
            {r.name}
          </option>
        ))}
      </select>

      {routineId && (
        <>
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
              onClick={addExerciseEntry}
              className="rounded-md bg-gray-100 px-3 py-2 text-sm dark:bg-gray-800"
            >
              Añadir
            </button>
          </div>

          <ul className="mt-6 space-y-4">
            {entries.map((entry) => {
              const exercise = seedExercises.find((e) => e.id === entry.exerciseId)
              return (
                <li
                  key={entry.exerciseId}
                  className="rounded-lg border border-gray-200 p-3 dark:border-gray-800"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{exercise?.name ?? entry.exerciseId}</span>
                    <button
                      type="button"
                      onClick={() => addSet(entry.exerciseId)}
                      className="text-sm text-blue-600 dark:text-blue-400"
                    >
                      + agregar serie
                    </button>
                  </div>

                  <ul className="mt-2 space-y-2">
                    {entry.sets.map((set, index) => (
                      <li key={index} className="flex items-center gap-3">
                        <span className="w-6 text-sm text-gray-500">#{index + 1}</span>
                        <label className="text-sm text-gray-500">
                          Reps
                          <input
                            type="number"
                            min={0}
                            value={set.reps}
                            onChange={(e) =>
                              updateSet(entry.exerciseId, index, { reps: Number(e.target.value) })
                            }
                            className="ml-1 w-16 rounded-md border border-gray-300 px-2 py-1 dark:border-gray-700 dark:bg-gray-900"
                          />
                        </label>
                        <label className="text-sm text-gray-500">
                          Peso ({weightUnit})
                          <input
                            type="number"
                            min={0}
                            value={kgToUnit(set.weight, weightUnit)}
                            onChange={(e) =>
                              updateSet(entry.exerciseId, index, {
                                weight: unitToKg(Number(e.target.value), weightUnit),
                              })
                            }
                            className="ml-1 w-20 rounded-md border border-gray-300 px-2 py-1 dark:border-gray-700 dark:bg-gray-900"
                          />
                        </label>
                        <label className="text-sm text-gray-500">
                          RPE
                          <input
                            type="number"
                            min={1}
                            max={10}
                            value={set.rpe ?? ''}
                            onChange={(e) =>
                              updateSet(entry.exerciseId, index, {
                                rpe: e.target.value ? Number(e.target.value) : undefined,
                              })
                            }
                            className="ml-1 w-14 rounded-md border border-gray-300 px-2 py-1 dark:border-gray-700 dark:bg-gray-900"
                          />
                        </label>
                        <button
                          type="button"
                          onClick={() => removeSet(entry.exerciseId, index)}
                          className="ml-auto text-sm text-red-600 dark:text-red-400"
                        >
                          Quitar
                        </button>
                      </li>
                    ))}
                    {entry.sets.length === 0 && (
                      <li className="text-sm text-gray-500 dark:text-gray-400">
                        Sin series registradas.
                      </li>
                    )}
                  </ul>
                </li>
              )
            })}
          </ul>

          <button
            type="button"
            onClick={handleSave}
            className="mt-6 rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white dark:bg-white dark:text-gray-900"
          >
            Guardar sesión
          </button>
        </>
      )}
    </div>
  )
}
