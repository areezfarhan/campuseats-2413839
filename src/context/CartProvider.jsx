import { CartContext } from './cart-context.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { useAuth } from '../hooks/useAuth.js'
import { addRecent } from '../services/recent.js'
import { useCallback, useMemo } from 'react'

function CartProvider({ children }) {
  const [cart, setCart] = useLocalStorage('campus-cart', [])
  const { user } = useAuth()

  // NEW: Recently viewed state

  const count = cart.reduce((sum, line) => sum + line.qty, 0)
  const total = cart.reduce((sum, line) => sum + (line.item.price * line.qty), 0)

  const addToCart = useCallback((item) => {
    setCart((prev) => {
      const existing = prev.find((line) => line.item.id === item.id)
      if (existing) {
        return prev.map((line) => line.item.id === item.id ? { ...line, qty: line.qty + 1 } : line)
      }
      return [...prev, { item, qty: 1 }]
    })

    // NEW: Track the item when added to cart
    if (user) addRecent(user.uid, item)
  }, [setCart, user])

  const changeQty = useCallback((itemId, delta) => {
    setCart((prev) =>
      prev.map((line) => line.item.id === itemId ? { ...line, qty: line.qty + delta } : line)
          .filter((line) => line.qty > 0)
    )
  }, [setCart])

  const removeFromCart = useCallback((itemId) => {
    setCart((prev) => prev.filter((line) => line.item.id !== itemId))
  }, [setCart])

  // TODO 1: clearCart wrapped in useCallback
  const clearCart = useCallback(() => {
    setCart([])
  }, [setCart])

  // useMemo: creates a new value object ONLY when the dependencies change.
  const value = useMemo(() => {
    const count = cart.reduce((sum, line) => sum + line.qty, 0)
    const total = cart.reduce((sum, line) => sum + (line.item.price * line.qty), 0)
    
    return { 
      cart, 
      count, 
      total, 
      addToCart, 
      changeQty, 
      removeFromCart, 
      clearCart 
    }
  }, [cart, addToCart, changeQty, removeFromCart, clearCart])

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
}

export default CartProvider

