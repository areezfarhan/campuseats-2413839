import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useCart } from '../hooks/useCart.js'
import { useAuth } from '../hooks/useAuth.js'
import { placeOrders } from '../services/orders.js'
import CartItem from '../components/CartItem.jsx'
import CheckoutForm from '../components/CheckoutForm.jsx'
import { useOnlineStatus } from '../hooks/useOnlineStatus.js'

function CartPage() {
  // Replaced placeOrder with clearCart
  const { cart, total, changeQty, removeFromCart, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const online = useOnlineStatus()


  async function handlePlaceOrder(details) {
    setError('')
    if (!online) {
      // Offline: do not wait. Firestore queues it.
      placeOrders(user, cart, details).catch((err) => console.error('Not sent:', err))
      clearCart()
      navigate('/orders')
      return
    }
    try {
      await placeOrders(user, cart, details)
      clearCart()
      navigate('/orders')
    } catch (err) {
      setError(`Could not place the order: ${err.message}`)
    }
  }

  if (cart.length === 0) {
    return <p className="muted">Your cart is empty. Pick something from a menu first.</p>
  }

  return (
    <div className="cart-layout">
      <div className="card">
        <ul className="cart-list">
          {cart.map((line) => (
            <CartItem key={line.item.id} line={line} onChangeQty={changeQty} onRemove={removeFromCart} />
          ))}
        </ul>
        <p className="cart-total">Total: RM{total.toFixed(2)}</p>
      </div>

      {/* Show error if the Firestore write fails */}
      {error && <p className="field-error" role="alert">{error}</p>}

      {/* Pass the user's display name to prefill the form */}
      <CheckoutForm defaultName={user?.displayName ?? ''} onPlaceOrder={handlePlaceOrder} />
    </div>
  )
}

export default CartPage