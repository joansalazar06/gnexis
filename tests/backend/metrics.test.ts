import { deleteApp } from 'firebase/app'
import { httpsCallable } from 'firebase/functions'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { createTestApp, signInTestUser } from './testUtils'

describe('recordMetric', () => {
  const ctx = createTestApp('metrics-test')

  beforeAll(async () => {
    await signInTestUser(ctx.auth)
  })

  afterAll(async () => {
    await deleteApp(ctx.app)
  })

  it('registra un peso corporal válido', async () => {
    const recordMetric = httpsCallable(ctx.functions, 'recordMetric')

    const result = await recordMetric({ date: new Date().toISOString(), weight: 80 })

    expect((result.data as { id: string }).id).toBeTruthy()
  })

  it('rechaza un peso no positivo', async () => {
    const recordMetric = httpsCallable(ctx.functions, 'recordMetric')

    await expect(
      recordMetric({ date: new Date().toISOString(), weight: 0 }),
    ).rejects.toThrow()
  })

  it('rechaza una fecha inválida', async () => {
    const recordMetric = httpsCallable(ctx.functions, 'recordMetric')

    await expect(recordMetric({ date: 'no-es-una-fecha', weight: 80 })).rejects.toThrow()
  })
})
