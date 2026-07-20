import { useMemo, useState } from 'react'
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { seedExercises } from '../exercises/seedData'
import { listSessions } from '../sessions/sessionStorage'
import { useWeightUnit } from '../settings/useWeightUnit'
import { kgToUnit } from '../../shared/lib/units'

function exerciseName(id: string) {
  return seedExercises.find((e) => e.id === id)?.name ?? id
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString()
}

export default function ProgressPage() {
  const sessions = listSessions()
  const { weightUnit } = useWeightUnit()

  const exerciseIds = useMemo(() => {
    const ids = new Set<string>()
    for (const session of sessions) {
      for (const entry of session.entries) ids.add(entry.exerciseId)
    }
    return [...ids]
  }, [sessions])

  const [selectedExercise, setSelectedExercise] = useState(exerciseIds[0] ?? '')

  const chartData = useMemo(() => {
    if (!selectedExercise) return []
    return sessions
      .filter((s) => s.entries.some((e) => e.exerciseId === selectedExercise))
      .map((s) => {
        const entry = s.entries.find((e) => e.exerciseId === selectedExercise)!
        const maxWeight = kgToUnit(Math.max(...entry.sets.map((set) => set.weight)), weightUnit)
        const volume = entry.sets.reduce(
          (sum, set) => sum + set.reps * kgToUnit(set.weight, weightUnit),
          0,
        )
        return { date: formatDate(s.date), maxWeight, volume: Math.round(volume) }
      })
      .reverse()
  }, [sessions, selectedExercise, weightUnit])

  const personalRecord = useMemo(() => {
    if (chartData.length === 0) return null
    return chartData.reduce((best, point) => (point.maxWeight > best.maxWeight ? point : best))
  }, [chartData])

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold">Progreso</h1>

      {sessions.length === 0 && (
        <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
          Aún no hay sesiones registradas. Ve a "Entrenar" para registrar tu primera sesión.
        </p>
      )}

      {exerciseIds.length > 0 && (
        <section className="mt-6">
          <label className="block text-sm font-medium">Ejercicio</label>
          <select
            value={selectedExercise}
            onChange={(e) => setSelectedExercise(e.target.value)}
            className="mt-1 rounded-md border border-gray-300 px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900"
          >
            {exerciseIds.map((id) => (
              <option key={id} value={id}>
                {exerciseName(id)}
              </option>
            ))}
          </select>

          {personalRecord && (
            <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
              Récord personal:{' '}
              <span className="font-semibold">
                {personalRecord.maxWeight} {weightUnit}
              </span>{' '}
              ({personalRecord.date})
            </p>
          )}

          <div className="mt-4 h-64 w-full max-w-2xl">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="maxWeight"
                  name={`Peso máx (${weightUnit})`}
                  stroke="#2563eb"
                />
                <Line type="monotone" dataKey="volume" name="Volumen" stroke="#16a34a" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>
      )}

      <section className="mt-8">
        <h2 className="text-lg font-semibold">Historial de sesiones</h2>
        <ul className="mt-3 space-y-2">
          {sessions.map((session) => (
            <li
              key={session.id}
              className="rounded-lg border border-gray-200 p-3 dark:border-gray-800"
            >
              <p className="font-medium">{formatDate(session.date)}</p>
              <ul className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                {session.entries.map((entry) => (
                  <li key={entry.exerciseId}>
                    {exerciseName(entry.exerciseId)} — {entry.sets.length} serie(s)
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
