import { createContext, useCallback, useContext, useMemo } from 'react'
import usePersistedReducer from '../hooks/usePersistedReducer'
import { authReducer, initialAuth, publicUser } from '../reducers/authReducer'
import { STORAGE_KEYS } from '../constants'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [state, dispatch] = usePersistedReducer(STORAGE_KEYS.auth, authReducer, initialAuth)

  const signUp = useCallback((name, email, password) => {
    if (state.users.some(u => u.email === email)) return { err: "Bu email allaqachon ro'yxatdan o'tgan" }
    const user = { id: Date.now(), name, email, password, role: 'user' }
    dispatch({ type: 'register', user })
    return { user: publicUser(user) }
  }, [state.users, dispatch])

  const signIn = useCallback((email, password) => {
    const user = state.users.find(u => u.email === email && u.password === password)
    if (!user) return { err: "Email yoki parol noto'g'ri" }
    dispatch({ type: 'login', user })
    return { user: publicUser(user) }
  }, [state.users, dispatch])

  const signOut = useCallback(() => dispatch({ type: 'logout' }), [dispatch])

  const value = useMemo(() => ({ user: state.user, signUp, signIn, signOut }), [state.user, signUp, signIn, signOut])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth AuthProvider ichida ishlatilishi kerak')
  return ctx
}
