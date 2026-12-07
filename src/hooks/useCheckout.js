import { useCallback } from 'react'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { useOrders } from '../context/OrdersContext'
import { useProducts } from '../context/ProductsContext'

// Savat + buyurtmalar + ombor + foydalanuvchi — bitta amalga birlashtiradi
export default function useCheckout() {
  const { user } = useAuth()
  const { lines, total, count, clear } = useCart()
  const { addOrder } = useOrders()
  const { reduceStock } = useProducts()
  return useCallback(phone => {
    addOrder({ id: Date.now(), name: user.name, email: user.email, phone, total, items: count, status: 'Yangi', date: new Date().toLocaleDateString('uz-UZ') })
    reduceStock(lines)
    clear()
  }, [user, lines, total, count, addOrder, reduceStock, clear])
}
