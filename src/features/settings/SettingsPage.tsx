import { useRef, useState } from 'react'
import { exportBackup, importBackup } from '../../shared/lib/storage'
import { useWeightUnit } from './useWeightUnit'

export default function SettingsPage() {
  const { weightUnit, setWeightUnit } = useWeightUnit()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [message, setMessage] = useState('')

  function handleExport() {
    const blob = new Blob([exportBackup()], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `gnexis-backup-${new Date().toISOString().slice(0, 10)}.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  async function handleImport(file: File) {
    const text = await file.text()
    try {
      importBackup(text)
      setMessage('Backup restaurado. Recarga las páginas para ver los datos.')
    } catch {
      setMessage('El archivo no es un backup válido.')
    }
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold">Ajustes</h1>

      <section className="mt-6">
        <h2 className="text-sm font-medium">Unidad de peso</h2>
        <div className="mt-2 flex gap-2">
          {(['kg', 'lb'] as const).map((unit) => (
            <button
              key={unit}
              type="button"
              onClick={() => setWeightUnit(unit)}
              className={`rounded-full px-3 py-1 text-sm ${
                weightUnit === unit
                  ? 'bg-gray-900 text-white dark:bg-white dark:text-gray-900'
                  : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'
              }`}
            >
              {unit}
            </button>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-sm font-medium">Respaldo de datos</h2>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Tus datos viven solo en este navegador. Descarga un respaldo periódicamente.
        </p>
        <div className="mt-3 flex gap-2">
          <button
            type="button"
            onClick={handleExport}
            className="rounded-md bg-gray-100 px-3 py-2 text-sm dark:bg-gray-800"
          >
            Descargar backup
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="rounded-md bg-gray-100 px-3 py-2 text-sm dark:bg-gray-800"
          >
            Restaurar backup
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (file) handleImport(file)
              e.target.value = ''
            }}
          />
        </div>
        {message && <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{message}</p>}
      </section>
    </div>
  )
}
