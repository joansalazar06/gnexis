import type { Exercise } from './types'

export const seedExercises: Exercise[] = [
  { id: 'bench-press', name: 'Press de banca', muscleGroup: 'Pecho', equipment: 'Barra' },
  { id: 'incline-db-press', name: 'Press inclinado con mancuernas', muscleGroup: 'Pecho', equipment: 'Mancuernas' },
  { id: 'push-up', name: 'Flexiones', muscleGroup: 'Pecho', equipment: 'Peso corporal' },
  { id: 'cable-fly', name: 'Aperturas en polea', muscleGroup: 'Pecho', equipment: 'Polea' },

  { id: 'deadlift', name: 'Peso muerto', muscleGroup: 'Espalda', equipment: 'Barra' },
  { id: 'pull-up', name: 'Dominadas', muscleGroup: 'Espalda', equipment: 'Peso corporal' },
  { id: 'barbell-row', name: 'Remo con barra', muscleGroup: 'Espalda', equipment: 'Barra' },
  { id: 'lat-pulldown', name: 'Jalón al pecho', muscleGroup: 'Espalda', equipment: 'Polea' },
  { id: 'seated-cable-row', name: 'Remo sentado en polea', muscleGroup: 'Espalda', equipment: 'Polea' },

  { id: 'squat', name: 'Sentadilla', muscleGroup: 'Piernas', equipment: 'Barra' },
  { id: 'leg-press', name: 'Prensa de piernas', muscleGroup: 'Piernas', equipment: 'Máquina' },
  { id: 'lunge', name: 'Zancadas', muscleGroup: 'Piernas', equipment: 'Mancuernas' },
  { id: 'leg-curl', name: 'Curl femoral', muscleGroup: 'Piernas', equipment: 'Máquina' },
  { id: 'leg-extension', name: 'Extensión de cuádriceps', muscleGroup: 'Piernas', equipment: 'Máquina' },
  { id: 'calf-raise', name: 'Elevación de talones', muscleGroup: 'Piernas', equipment: 'Máquina' },

  { id: 'overhead-press', name: 'Press militar', muscleGroup: 'Hombros', equipment: 'Barra' },
  { id: 'lateral-raise', name: 'Elevaciones laterales', muscleGroup: 'Hombros', equipment: 'Mancuernas' },
  { id: 'rear-delt-fly', name: 'Aperturas posteriores', muscleGroup: 'Hombros', equipment: 'Mancuernas' },
  { id: 'face-pull', name: 'Face pull', muscleGroup: 'Hombros', equipment: 'Polea' },

  { id: 'barbell-curl', name: 'Curl de bíceps con barra', muscleGroup: 'Brazos', equipment: 'Barra' },
  { id: 'hammer-curl', name: 'Curl martillo', muscleGroup: 'Brazos', equipment: 'Mancuernas' },
  { id: 'triceps-pushdown', name: 'Extensión de tríceps en polea', muscleGroup: 'Brazos', equipment: 'Polea' },
  { id: 'dips', name: 'Fondos en paralelas', muscleGroup: 'Brazos', equipment: 'Peso corporal' },

  { id: 'plank', name: 'Plancha', muscleGroup: 'Core', equipment: 'Peso corporal' },
  { id: 'crunch', name: 'Abdominales', muscleGroup: 'Core', equipment: 'Peso corporal' },
  { id: 'hanging-leg-raise', name: 'Elevación de piernas colgado', muscleGroup: 'Core', equipment: 'Peso corporal' },

  { id: 'running', name: 'Correr', muscleGroup: 'Cardio', equipment: 'Ninguno' },
  { id: 'rowing-machine', name: 'Remo (máquina)', muscleGroup: 'Cardio', equipment: 'Máquina' },
]
