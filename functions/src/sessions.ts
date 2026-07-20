import { getFirestore, FieldValue } from 'firebase-admin/firestore'
import { onCall } from 'firebase-functions/v2/https'
import { requireUid, validateSessionInput } from './validation.js'

export const logSession = onCall(async (request) => {
  const uid = requireUid(request.auth?.uid)
  const { routineId, entries } = validateSessionInput(request.data)

  const ref = getFirestore().collection('users').doc(uid).collection('sessions').doc()
  await ref.set({
    date: new Date().toISOString(),
    routineId: routineId ?? null,
    entries,
    createdAt: FieldValue.serverTimestamp(),
  })

  return { id: ref.id }
})
