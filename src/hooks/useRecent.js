import { useEffect, useState } from 'react'
import { subscribeToRecent, clearRecentList } from '../services/recent.js'
import { useAuth } from './useAuth.js'

export function useRecent() {
  const { user } = useAuth()
  const [recent, setRecent] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!user) {
      setRecent([])
      setLoading(false)
      return
    }
    const unsubscribe = subscribeToRecent(
      user.uid,
      (data) => { setRecent(data); setLoading(false) },
      (err) => { setError(err.message); setLoading(false) },
    )
    return unsubscribe
  }, [user])

  function clearRecent() {
    if (user) clearRecentList(user.uid)
  }

  return { recent, loading, error, clearRecent }
}