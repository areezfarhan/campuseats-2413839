import { useEffect, useState } from 'react'
import { subscribeToMyOrders } from '../services/orders.js'
import { useAuth } from './useAuth.js'

export function useMyOrders() {
  // 1. Added fromCache state
  const [fromCache, setFromCache] = useState(false)
  const { user } = useAuth()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!user) return
    const unsubscribe = subscribeToMyOrders(
      user.uid,
      // 2. Updated callback to receive the 'cached' argument
      (data, cached) => {
        setOrders(data)
        setFromCache(cached)
        setLoading(false)
      },
      (err) => { setError(err.message); setLoading(false) },
    )
    return unsubscribe
  }, [user])

  // 3. Added fromCache to the return object
  return { orders, loading, error, fromCache }
}