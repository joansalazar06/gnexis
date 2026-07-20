import { getFirestore, FieldValue } from 'firebase-admin/firestore'
import { onCall } from 'firebase-functions/v2/https'
import { requireUid, validateMetricInput } from './validation.js'

export const recordMetric = onCall(async (request) => {
  const uid = requireUid(request.auth?.uid)
  const { date, weight, measurements } = validateMetricInput(request.data)

  const ref = getFirestore().collection('users').doc(uid).collection('metrics').doc()
  await ref.set({
    date,
    weight,
    measurements: measurements ?? null,
    createdAt: FieldValue.serverTimestamp(),
  })

  return { id: ref.id }
})
