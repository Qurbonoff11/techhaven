import { motion } from 'framer-motion'
import { ShoppingCart } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import ProductImage from './ProductImage'
import Stars from './Stars'

export default function ProductCard({ product: p, index = 0 }) {
  const { add } = useCart()
  return (
    <motion.div layout initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: .95 }} transition={{ delay: Math.min(index, 8) * .04 }}
      whileHover={{ y: -6, borderColor: '#ff6a00' }} className="relative rounded-lg border border-line bg-panel p-4">
      {p.badge && <span className="absolute left-6 top-6 z-10 rounded bg-brand px-2 py-0.5 text-[10px] font-bold text-black">{p.badge}</span>}
      <div className="grid h-36 place-items-center overflow-hidden rounded-md bg-gradient-to-br from-[#1d1d22] to-[#101013]"><ProductImage product={p} /></div>
      <h3 className="mt-3 truncate text-sm font-medium">{p.name}</h3>
      <div className="mt-1 flex items-baseline gap-2"><b>${p.price}</b>{p.old > 0 && <s className="text-xs text-zinc-500">${p.old}</s>}</div>
      <div className="mt-1 flex items-center gap-1 text-[11px] text-zinc-500"><Stars value={p.rating} />({p.reviews})</div>
      <motion.button whileTap={{ scale: .94 }} disabled={!p.stock} onClick={() => add(p)} className="btn mt-3 flex w-full items-center justify-center gap-2 disabled:opacity-40">
        <ShoppingCart size={14} />{p.stock ? 'Savatga' : 'Tugagan'}
      </motion.button>
    </motion.div>
  )
}
