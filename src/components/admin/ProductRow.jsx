import { motion } from 'framer-motion'
import { Pencil, Trash2 } from 'lucide-react'
import { useProducts } from '../../context/ProductsContext'
import { LOW_STOCK } from '../../constants'
import ProductImage from '../product/ProductImage'

export default function ProductRow({ product: p, onEdit }) {
  const { deleteProduct } = useProducts()
  return (
    <motion.tr layout exit={{ opacity: 0, x: 40 }} className="border-b border-line last:border-0">
      <td className="p-3"><div className="flex items-center gap-3"><div className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded bg-bg"><ProductImage product={p} size={18} /></div>{p.name}</div></td>
      <td className="text-zinc-400">{p.cat}</td>
      <td>${p.price}</td>
      <td className={p.stock < LOW_STOCK ? 'text-brand' : ''}>{p.stock}</td>
      <td className="space-x-3 pr-3 text-right">
        <button aria-label="Tahrirlash" onClick={() => onEdit(p)}><Pencil size={15} /></button>
        <button aria-label="O'chirish" onClick={() => confirm("Mahsulot o'chirilsinmi?") && deleteProduct(p.id)}><Trash2 size={15} className="text-red-400" /></button>
      </td>
    </motion.tr>
  )
}
