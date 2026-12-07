import { MotionConfig } from 'framer-motion'
import { AuthProvider } from './AuthContext'
import { ProductsProvider } from './ProductsContext'
import { OrdersProvider } from './OrdersContext'
import { CartProvider } from './CartContext'

// Tartib muhim: CartProvider ProductsProvider'ga tayanadi
export default function AppProviders({ children }) {
  return (
    <MotionConfig reducedMotion="user">
      <AuthProvider><ProductsProvider><OrdersProvider><CartProvider>{children}</CartProvider></OrdersProvider></ProductsProvider></AuthProvider>
    </MotionConfig>
  )
}
