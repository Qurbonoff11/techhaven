import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Plus } from 'lucide-react'
import { useProducts } from '../../context/ProductsContext'
import ProductRow from './ProductRow'
import ProductForm from './ProductForm'

export default function ProductsTab() {
  const { products } = useProducts()
  const [editing, setEditing] = useState(null) // null = yopiq, {} = yangi, product = tahrirlash

  return (<>
    <div className="mb-4 flex items-center justify-between">
      <h2 className="font-display">Mahsulotlar</h2>
      <button className="btn flex items-center gap-2" onClick={() => setEditing({})}><Plus size={16} />Qo'shish</button>
    </div>
    <div className="overflow-x-auto rounded-lg border border-line bg-panel">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-line text-xs text-zinc-500"><tr><th className="p-3">Nomi</th><th>Kategoriya</th><th>Narx</th><th>Soni</th><th /></tr></thead>
        <tbody><AnimatePresence>{products.map(p => <ProductRow key={p.id} product={p} onEdit={setEditing} />)}</AnimatePresence></tbody>
      </table>
    </div>
    <AnimatePresence>{editing && <ProductForm item={editing.id ? editing : null} onClose={() => setEditing(null)} />}</AnimatePresence>
  </>)
}
