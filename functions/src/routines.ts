import { getFirestore, FieldValue } from 'firebase-admin/firestore'
import { onCall } from 'firebase-functions/v2/https'
import { requireUid, validateRoutineId, validateRoutineInput } from './validation.js'

export const createRoutine = onCall(async (request) => {
  const uid = requireUid(request.auth?.uid)
  const routine = validateRoutineInput(request.data)

  const ref = getFirestore().collection('users').doc(uid).collection('routines').doc()
  await ref.set({ ...routine, createdAt: FieldValue.serverTimestamp() })

  return { id: ref.id }
})

export const deleteRoutine = onCall(async (request) => {
  const uid = requireUid(request.auth?.uid)
  const id = validateRoutineId(request.data)

  await getFirestore().collection('users').doc(uid).collection('routines').doc(id).delete()

  return { ok: true }
})
