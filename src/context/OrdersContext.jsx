import { createContext, useCallback, useContext, useMemo } from 'react'
import usePersistedReducer from '../hooks/usePersistedReducer'
import { ordersReducer } from '../reducers/ordersReducer'
import { STORAGE_KEYS } from '../constants'

const OrdersContext = createContext(null)

export function OrdersProvider({ children }) {
  const [orders, dispatch] = usePersistedReducer(STORAGE_KEYS.orders, ordersReducer, [])
  const addOrder = useCallback(order => dispatch({ type: 'add', order }), [dispatch])
  const advanceOrder = useCallback(id => dispatch({ type: 'advance', id }), [dispatch])
  const value = useMemo(() => ({ orders, addOrder, advanceOrder }), [orders, addOrder, advanceOrder])
  return <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>
}

export function useOrders() {
  const ctx = useContext(OrdersContext)
  if (!ctx) throw new Error('useOrders OrdersProvider ichida ishlatilishi kerak')
  return ctx
}
