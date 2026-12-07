import { createContext, useCallback, useContext, useMemo, useReducer, useState } from 'react'
import { cartReducer } from '../reducers/cartReducer'
import { useProducts } from './ProductsContext'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const { products } = useProducts()
  const [items, dispatch] = useReducer(cartReducer, [])
  const [open, setOpen] = useState(false)

  const lines = useMemo(() => items.map(i => { const p = products.find(x => x.id === i.id); return p && { ...p, q: i.q } }).filter(Boolean), [items, products])
  const total = useMemo(() => lines.reduce((s, l) => s + l.price * l.q, 0), [lines])
  const count = useMemo(() => lines.reduce((s, l) => s + l.q, 0), [lines])

  const add = useCallback(product => { dispatch({ type: 'add', id: product.id }); setOpen(true) }, [])
  const changeQty = useCallback((id, delta) => dispatch({ type: 'qty', id, delta }), [])
  const clear = useCallback(() => dispatch({ type: 'clear' }), [])

  const value = useMemo(() => ({ lines, total, count, open, setOpen, add, changeQty, clear }), [lines, total, count, open, add, changeQty, clear])
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart CartProvider ichida ishlatilishi kerak')
  return ctx
}
