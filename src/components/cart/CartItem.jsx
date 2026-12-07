import { motion } from 'framer-motion'
import { Minus, Plus } from 'lucide-react'
import { useCart } from '../../context/CartContext'

export default function CartItem({ line }) {
  const { changeQty } = useCart()
  return (
    <motion.li layout className="flex items-center justify-between rounded-md border border-line p-3 text-sm">
      <div className="min-w-0"><div className="truncate">{line.name}</div><div className="text-brand">${line.price * line.q}</div></div>
      <div className="flex items-center gap-2">
        <button aria-label="Kamaytirish" onClick={() => changeQty(line.id, -1)}><Minus size={14} /></button>{line.q}
        <button aria-label="Ko'paytirish" onClick={() => changeQty(line.id, 1)}><Plus size={14} /></button>
      </div>
    </motion.li>
  )
}
