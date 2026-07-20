import { useState } from 'react'
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { useWeightUnit } from '../settings/useWeightUnit'
import { kgToUnit, unitToKg } from '../../shared/lib/units'
import { deleteMetric, listMetrics, saveMetric } from './metricStorage'

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString()
}

function todayInputValue() {
  return new Date().toISOString().slice(0, 10)
}

export default function MetricsPage() {
  const [metrics, setMetrics] = useState(listMetrics)
  const [date, setDate] = useState(todayInputValue)
  const [weight, setWeight] = useState('')
  const [waist, setWaist] = useState('')
  const { weightUnit } = useWeightUnit()

  function handleAdd() {
    if (!weight) return
    const measurements = waist ? { cintura: Number(waist) } : undefined
    saveMetric({
      id: crypto.randomUUID(),
      date: new Date(date).toISOString(),
      weight: unitToKg(Number(weight), weightUnit),
      measurements,
    })
    setMetrics(listMetrics())
    setWeight('')
    setWaist('')
  }

  function handleDelete(id: string) {
    deleteMetric(id)
    setMetrics(listMetrics())
  }

  const chartData = [...metrics]
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((m) => ({ date: formatDate(m.date), weight: kgToUnit(m.weight, weightUnit) }))

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold">Métricas corporales</h1>

      <div className="mt-4 flex flex-wrap items-end gap-3">
        <label className="text-sm text-gray-500">
          Fecha
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="mt-1 block rounded-md border border-gray-300 px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900"
          />
        </label>
        <label className="text-sm text-gray-500">
          Peso ({weightUnit})
          <input
            type="number"
            min={0}
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="mt-1 block w-24 rounded-md border border-gray-300 px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900"
          />
        </label>
        <label className="text-sm text-gray-500">
          Cintura (cm, opcional)
          <input
            type="number"
            min={0}
            value={waist}
            onChange={(e) => setWaist(e.target.value)}
            className="mt-1 block w-28 rounded-md border border-gray-300 px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900"
          />
        </label>
        <button
          type="button"
          onClick={handleAdd}
          className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white dark:bg-white dark:text-gray-900"
        >
          Registrar
        </button>
      </div>

      {chartData.length > 0 && (
        <div className="mt-6 h-64 w-full max-w-2xl">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" fontSize={12} />
              <YAxis fontSize={12} domain={['auto', 'auto']} />
              <Tooltip />
              <Line type="monotone" dataKey="weight" name={`Peso (${weightUnit})`} stroke="#2563eb" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      <ul className="mt-6 space-y-2">
        {metrics.map((metric) => (
          <li
            key={metric.id}
            className="flex items-center justify-between rounded-lg border border-gray-200 p-3 dark:border-gray-800"
          >
            <span>
              {formatDate(metric.date)} — {kgToUnit(metric.weight, weightUnit)} {weightUnit}
              {metric.measurements?.cintura ? ` · cintura ${metric.measurements.cintura} cm` : ''}
            </span>
            <button
              type="button"
              onClick={() => handleDelete(metric.id)}
              className="text-sm text-red-600 dark:text-red-400"
            >
              Eliminar
            </button>
          </li>
        ))}
      </ul>

      {metrics.length === 0 && (
        <p className="mt-6 text-sm text-gray-500 dark:text-gray-400">
          Aún no has registrado tu peso corporal.
        </p>
      )}
    </div>
  )
}
