import { deleteApp } from 'firebase/app'
import { httpsCallable } from 'firebase/functions'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { createTestApp, signInTestUser } from './testUtils'

describe('logSession', () => {
  const ctx = createTestApp('sessions-test')

  beforeAll(async () => {
    await signInTestUser(ctx.auth)
  })

  afterAll(async () => {
    await deleteApp(ctx.app)
  })

  it('guarda una sesión válida con una serie', async () => {
    const logSession = httpsCallable(ctx.functions, 'logSession')

    const result = await logSession({
      entries: [{ exerciseId: 'squat', sets: [{ reps: 8, weight: 100 }] }],
    })

    expect((result.data as { id: string }).id).toBeTruthy()
  })

  it('rechaza una sesión sin entries', async () => {
    const logSession = httpsCallable(ctx.functions, 'logSession')

    await expect(logSession({ entries: [] })).rejects.toThrow()
  })

  it('rechaza una serie con reps no positivas', async () => {
    const logSession = httpsCallable(ctx.functions, 'logSession')

    await expect(
      logSession({
        entries: [{ exerciseId: 'squat', sets: [{ reps: 0, weight: 100 }] }],
      }),
    ).rejects.toThrow()
  })

  it('rechaza un rpe fuera de rango', async () => {
    const logSession = httpsCallable(ctx.functions, 'logSession')

    await expect(
      logSession({
        entries: [{ exerciseId: 'squat', sets: [{ reps: 8, weight: 100, rpe: 12 }] }],
      }),
    ).rejects.toThrow()
  })
})
