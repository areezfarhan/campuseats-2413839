import { useState } from 'react'

const MAHALLAHS = ['Ali', 'Aminah', 'Faruq', 'Asiah', 'Bilal', 'Hafsa', 'Uthman', 'Zubair']

function validate(values){
  const errors = {}
  if(values.name.trim().length < 3) errors.name = 'Enter your name (at least 3 characters).'
  // TODO 1: mahallah must be chosen
  if(!values.mahallah) errors.mahallah = 'Please select your mahallah.'
  // TODO 2: pickupTime must be between 07:00 and 22:00
  if(!values.pickupTime || values.pickupTime < '07:00' || values.pickupTime > '22:00') {
    errors.pickupTime = 'Pickup time must be between 07:00 and 22:00.'
  }
  return errors
}

// CHANGED: added defaultName prop
function CheckoutForm({ defaultName = '', onPlaceOrder }){
  // CHANGED: start state with name: defaultName
  const [values, setValues] = useState({ name: defaultName, mahallah: '', pickupTime: '' })
  const [errors, setErrors] = useState({})

  function handleChange(event){
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
  }

  function handleSubmit(event){
    event.preventDefault()
    const found = validate(values)
    setErrors(found)
    // TODO 3: if found has no keys, call onPlaceOrder
    if(Object.keys(found).length === 0){
      onPlaceOrder(values)
    }
  }

  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      <h3>Checkout</h3>

      <label htmlFor="name">Name</label>
      <input id="name" name="name" value={values.name} onChange={handleChange}/>
      {errors.name && <p className="field-error">{errors.name}</p>}

      <label htmlFor="mahallah">Mahallah</label>
      <select id="mahallah" name="mahallah" value={values.mahallah} onChange={handleChange}>
        <option value="">Select...</option>
        {MAHALLAHS.map((m) => <option key={m} value={m}>{m}</option>)}
      </select>
      {/* TODO 4: show errors.mahallah */}
      {errors.mahallah && <p className="field-error">{errors.mahallah}</p>}

      {/* TODO 5: label + input + error for pickupTime */}
      <label htmlFor="pickupTime">Pickup Time</label>
      <input id="pickupTime" name="pickupTime" type="time" value={values.pickupTime} onChange={handleChange}/>
      {errors.pickupTime && <p className="field-error">{errors.pickupTime}</p>}

      <button type="submit" className="btn">Place order</button>
    </form>
  )
}

export default CheckoutForm