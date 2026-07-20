import { deleteApp } from 'firebase/app'
import { httpsCallable } from 'firebase/functions'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { createTestApp, signInTestUser } from './testUtils'

describe('createRoutine / deleteRoutine', () => {
  const ctx = createTestApp('routines-test')
  const anonCtx = createTestApp('routines-test-unauth')

  beforeAll(async () => {
    await signInTestUser(ctx.auth)
  })

  afterAll(async () => {
    await deleteApp(ctx.app)
    await deleteApp(anonCtx.app)
  })

  it('crea una rutina válida', async () => {
    const createRoutine = httpsCallable(ctx.functions, 'createRoutine')

    const result = await createRoutine({
      name: 'Día de pierna',
      exercises: [{ exerciseId: 'squat', targetSets: 3, targetReps: 10 }],
    })

    expect((result.data as { id: string }).id).toBeTruthy()
  })

  it('rechaza una rutina sin nombre', async () => {
    const createRoutine = httpsCallable(ctx.functions, 'createRoutine')

    await expect(createRoutine({ name: '', exercises: [] })).rejects.toThrow()
  })

  it('rechaza un ejercicio con targetSets inválido', async () => {
    const createRoutine = httpsCallable(ctx.functions, 'createRoutine')

    await expect(
      createRoutine({
        name: 'Rutina inválida',
        exercises: [{ exerciseId: 'squat', targetSets: 0, targetReps: 10 }],
      }),
    ).rejects.toThrow()
  })

  it('elimina una rutina existente', async () => {
    const createRoutine = httpsCallable(ctx.functions, 'createRoutine')
    const removeRoutine = httpsCallable(ctx.functions, 'deleteRoutine')

    const created = await createRoutine({ name: 'Temporal', exercises: [] })
    const { id } = created.data as { id: string }

    await expect(removeRoutine({ id })).resolves.toBeTruthy()
  })

  it('rechaza la llamada de un usuario no autenticado', async () => {
    const createRoutine = httpsCallable(anonCtx.functions, 'createRoutine')

    await expect(createRoutine({ name: 'Sin sesión', exercises: [] })).rejects.toThrow()
  })
})
