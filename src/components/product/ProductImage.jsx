import { useEffect, useState } from 'react'
import { categoryIcon } from '../../data/categories'

// Rasm bor va yuklansa — rasm, aks holda kategoriya ikonkasi
export default function ProductImage({ product, size = 56 }) {
  const [failed, setFailed] = useState(false)
  useEffect(() => { setFailed(false) }, [product.image])
  const Icon = categoryIcon(product.cat)
  return product.image && !failed
    ? <img src={product.image} alt={product.name} loading="lazy" onError={() => setFailed(true)} className="h-full w-full object-cover" />
    : <Icon size={size} strokeWidth={1.2} className="text-zinc-400" />
}
