import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import useCheckout from '../../hooks/useCheckout'

export default function CheckoutForm({ total, onDone, onNavigate }) {
  const { user } = useAuth()
  const checkout = useCheckout()
  const [phone, setPhone] = useState('')
  const phoneRef = useRef(null)
  useEffect(() => { phoneRef.current?.focus() }, [user])

  const submit = () => {
    if (!phone.trim()) return phoneRef.current?.focus()
    checkout(phone)
    onDone()
  }
  return (
    <div className="space-y-2 border-t border-line pt-4">
      <div className="flex justify-between py-1"><span>Jami</span><b>${total}</b></div>
      {user ? <>
        <input ref={phoneRef} className="input" placeholder="Telefon raqam" value={phone} onChange={e => setPhone(e.target.value)} onKeyDown={e => e.key === 'Enter' && submit()} />
        <button className="btn w-full" onClick={submit}>Buyurtma berish</button></> :
        <Link to="/signin" state={{ from: '/' }} onClick={onNavigate} className="btn block text-center">Buyurtma uchun kiring</Link>}
    </div>
  )
}
