import { doc, getDoc, onSnapshot, setDoc } from 'firebase/firestore'
import { db } from '../firebase.js'
import { addToRecentlyViewed } from '../features.js'

export function subscribeToRecent(uid, onData, onError) {
  return onSnapshot(
    doc(db, 'recent', uid),
    (snap) => onData(snap.exists() ? snap.data().items ?? [] : []),
    onError,
  )
}

export async function addRecent(uid, item) {
  const ref = doc(db, 'recent', uid)
  const snap = await getDoc(ref)
  const current = snap.exists() ? snap.data().items ?? [] : []
  
  // USE YOUR PURE FUNCTION HERE!
  const next = addToRecentlyViewed(current, item)
  
  await setDoc(ref, { items: next }, { merge: true })
}

export function clearRecentList(uid) {
  return setDoc(doc(db, 'recent', uid), { items: [] })
}