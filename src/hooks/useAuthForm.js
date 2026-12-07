import { useCallback, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function useAuthForm(mode) {
  const { signIn, signUp } = useAuth()
  const navigate = useNavigate()
  const { state } = useLocation()
  const isSignUp = mode === 'signup'
  const [values, setValues] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')

  const onChange = useCallback(key => e => setValues(v => ({ ...v, [key]: e.target.value })), [])

  const onSubmit = e => {
    e.preventDefault()
    const { name, email, password } = values
    if (!email || !password || (isSignUp && !name)) return setError("Barcha maydonlarni to'ldiring")
    if (isSignUp && password.length < 6) return setError("Parol kamida 6 ta belgi bo'lsin")
    const res = isSignUp ? signUp(name, email, password) : signIn(email, password)
    if (res.err) return setError(res.err)
    navigate(state?.from || (res.user.role === 'admin' ? '/admin' : '/'), { replace: true })
  }
  return { isSignUp, values, error, onChange, onSubmit, linkState: state }
}
