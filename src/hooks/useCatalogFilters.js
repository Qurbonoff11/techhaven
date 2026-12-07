import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useProducts } from '../context/ProductsContext'

const MODE_FILTER = { all: () => true, deals: p => p.old > 0, new: p => p.badge === 'NEW' }

// URL query (q, cat, sort) — yagona haqiqat manbai; filtrlangan ro'yxatni qaytaradi
export default function useCatalogFilters(mode) {
  const { products } = useProducts()
  const [params, setParams] = useSearchParams()
  const rawQuery = params.get('q') || ''
  const cat = params.get('cat') || ''
  const sort = params.get('sort') || ''

  const setParam = useCallback((key, value) => {
    const next = new URLSearchParams(params)
    value ? next.set(key, value) : next.delete(key)
    setParams(next, { replace: true })
  }, [params, setParams])

  const list = useMemo(() => {
    const q = rawQuery.toLowerCase().trim()
    const res = products.filter(p => MODE_FILTER[mode](p) && (!cat || p.cat === cat) && `${p.name} ${p.cat}`.toLowerCase().includes(q))
    return sort ? [...res].sort((a, b) => (sort === 'asc' ? a.price - b.price : b.price - a.price)) : res
  }, [products, mode, cat, rawQuery, sort])

  return { list, rawQuery, cat, sort, setParam }
}
