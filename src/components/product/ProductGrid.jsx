import { AnimatePresence, motion } from 'framer-motion'
import ProductCard from './ProductCard'

export default function ProductGrid({ products, emptyText }) {
  return (<>
    <motion.div layout className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <AnimatePresence>{products.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}</AnimatePresence>
    </motion.div>
    {!products.length && emptyText && <p className="py-16 text-center text-sm text-zinc-500">{emptyText}</p>}
  </>)
}
