import { initializeApp } from 'firebase/app'
import { connectAuthEmulator, getAuth, signInAnonymously } from 'firebase/auth'
import { connectFunctionsEmulator, getFunctions } from 'firebase/functions'

const PROJECT_ID = 'demo-gnexis'

// Crea una app cliente de Firebase apuntando a los emuladores locales.
// Cada test la debe crear con un nombre único (initializeApp no permite
// reinicializar la misma app por defecto).
export function createTestApp(name: string) {
  const app = initializeApp({ projectId: PROJECT_ID, apiKey: 'test-api-key' }, name)

  const auth = getAuth(app)
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })

  const functions = getFunctions(app)
  connectFunctionsEmulator(functions, '127.0.0.1', 5001)

  return { app, auth, functions }
}

export async function signInTestUser(auth: ReturnType<typeof getAuth>) {
  const credential = await signInAnonymously(auth)
  return credential.user.uid
}
