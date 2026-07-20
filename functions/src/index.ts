import { initializeApp } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'

initializeApp()
// targetWeight y rpe son opcionales (undefined) en los tipos de entrada;
// el Admin SDK rechaza `undefined` anidado por defecto.
getFirestore().settings({ ignoreUndefinedProperties: true })

export { createRoutine, deleteRoutine } from './routines.js'
export { logSession } from './sessions.js'
export { recordMetric } from './metrics.js'
