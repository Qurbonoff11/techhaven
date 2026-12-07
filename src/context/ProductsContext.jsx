import { createContext, useCallback, useContext, useMemo } from 'react'
import usePersistedReducer from '../hooks/usePersistedReducer'
import { productsReducer } from '../reducers/productsReducer'
import { SEED_PRODUCTS } from '../data/products'
import { STORAGE_KEYS } from '../constants'

const ProductsContext = createContext(null)

export function ProductsProvider({ children }) {
  const [products, dispatch] = usePersistedReducer(STORAGE_KEYS.products, productsReducer, SEED_PRODUCTS)
  const saveProduct = useCallback(product => dispatch({ type: 'save', product }), [dispatch])
  const deleteProduct = useCallback(id => dispatch({ type: 'delete', id }), [dispatch])
  const reduceStock = useCallback(lines => dispatch({ type: 'reduceStock', lines }), [dispatch])
  const value = useMemo(() => ({ products, saveProduct, deleteProduct, reduceStock }), [products, saveProduct, deleteProduct, reduceStock])
  return <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>
}

export function useProducts() {
  const ctx = useContext(ProductsContext)
  if (!ctx) throw new Error('useProducts ProductsProvider ichida ishlatilishi kerak')
  return ctx
}
