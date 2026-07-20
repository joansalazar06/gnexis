import { NavLink, Route, Routes } from 'react-router-dom'
import HomePage from './app/HomePage'
import ExerciseLibraryPage from './features/exercises/ExerciseLibraryPage'
import RoutinesPage from './features/routines/RoutinesPage'
import RoutineFormPage from './features/routines/RoutineFormPage'
import LoggerPage from './features/sessions/LoggerPage'
import ProgressPage from './features/progress/ProgressPage'
import MetricsPage from './features/metrics/MetricsPage'
import SettingsPage from './features/settings/SettingsPage'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `px-3 py-2 rounded-md text-sm font-medium ${
    isActive
      ? 'bg-gray-900 text-white dark:bg-white dark:text-gray-900'
      : 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'
  }`

function App() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <nav className="flex flex-wrap gap-1 border-b border-gray-200 p-3 dark:border-gray-800">
        <NavLink to="/" end className={navLinkClass}>
          Inicio
        </NavLink>
        <NavLink to="/ejercicios" className={navLinkClass}>
          Ejercicios
        </NavLink>
        <NavLink to="/rutinas" className={navLinkClass}>
          Rutinas
        </NavLink>
        <NavLink to="/entrenar" className={navLinkClass}>
          Entrenar
        </NavLink>
        <NavLink to="/progreso" className={navLinkClass}>
          Progreso
        </NavLink>
        <NavLink to="/metricas" className={navLinkClass}>
          Métricas
        </NavLink>
        <NavLink to="/ajustes" className={navLinkClass}>
          Ajustes
        </NavLink>
      </nav>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/ejercicios" element={<ExerciseLibraryPage />} />
        <Route path="/rutinas" element={<RoutinesPage />} />
        <Route path="/rutinas/:id" element={<RoutineFormPage />} />
        <Route path="/entrenar" element={<LoggerPage />} />
        <Route path="/progreso" element={<ProgressPage />} />
        <Route path="/metricas" element={<MetricsPage />} />
        <Route path="/ajustes" element={<SettingsPage />} />
      </Routes>
    </div>
  )
}

export default App
