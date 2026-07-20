import { readFileSync } from 'node:fs'
import {
  type RulesTestEnvironment,
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
} from '@firebase/rules-unit-testing'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

let testEnv: RulesTestEnvironment

const OWNER_ID = 'user-a'
const OTHER_ID = 'user-b'

beforeAll(async () => {
  testEnv = await initializeTestEnvironment({
    projectId: 'demo-gnexis',
    firestore: {
      rules: readFileSync('firestore.rules', 'utf8'),
      host: '127.0.0.1',
      port: 8080,
    },
  })
})

afterAll(async () => {
  await testEnv.cleanup()
})

async function seedOwnerRoutine() {
  await testEnv.withSecurityRulesDisabled(async (context) => {
    await setDoc(doc(context.firestore(), `users/${OWNER_ID}/routines/r1`), { name: 'Test' })
  })
}

describe('firestore.rules', () => {
  it('el dueño puede leer su propia rutina', async () => {
    await seedOwnerRoutine()
    const ownerDb = testEnv.authenticatedContext(OWNER_ID).firestore()

    await assertSucceeds(getDoc(doc(ownerDb, `users/${OWNER_ID}/routines/r1`)))
  })

  it('otro usuario autenticado no puede leer la rutina', async () => {
    await seedOwnerRoutine()
    const otherDb = testEnv.authenticatedContext(OTHER_ID).firestore()

    await assertFails(getDoc(doc(otherDb, `users/${OWNER_ID}/routines/r1`)))
  })

  it('un usuario no autenticado no puede leer nada', async () => {
    await seedOwnerRoutine()
    const anonDb = testEnv.unauthenticatedContext().firestore()

    await assertFails(getDoc(doc(anonDb, `users/${OWNER_ID}/routines/r1`)))
  })

  it('el cliente no puede escribir directamente (solo las Cloud Functions vía Admin SDK)', async () => {
    const ownerDb = testEnv.authenticatedContext(OWNER_ID).firestore()

    await assertFails(setDoc(doc(ownerDb, `users/${OWNER_ID}/routines/r2`), { name: 'Directo' }))
  })
})
