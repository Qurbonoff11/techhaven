import { useRef } from 'react'
import { CATEGORIES } from '../../data/categories'
import { BADGE_OPTIONS } from '../../constants'
import useProductForm from '../../hooks/useProductForm'
import Modal from '../ui/Modal'
import Select from '../ui/Select'
import ProductImage from '../product/ProductImage'

function NumberField({ label, value, onChange }) {
  return <label>{label}<input type="number" min="0" className="input" value={value} onChange={e => onChange(+e.target.value)} /></label>
}

export default function ProductForm({ item, onClose }) {
  const { form, setField, pickImage, submit } = useProductForm(item, onClose)
  const fileRef = useRef(null)
  const isDataUrl = form.image?.startsWith('data:')

  return (
    <Modal title={item ? 'Mahsulotni tahrirlash' : 'Yangi mahsulot'} onClose={onClose}>
      <input className="input" placeholder="Mahsulot nomi" value={form.name} onChange={e => setField('name', e.target.value)} />
      <Select label="Kategoriya" value={form.cat} onChange={v => setField('cat', v)} options={CATEGORIES.map(c => [c.name, c.name])} />
      <div className="grid grid-cols-3 gap-2 text-xs text-zinc-400">
        <NumberField label="Narx ($)" value={form.price} onChange={v => setField('price', v)} />
        <NumberField label="Eski narx" value={form.old} onChange={v => setField('old', v)} />
        <NumberField label="Soni" value={form.stock} onChange={v => setField('stock', v)} />
      </div>
      <div className="flex items-center gap-3">
        <div className="grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-md bg-bg"><ProductImage product={form} size={28} /></div>
        <div className="flex-1 space-y-2">
          <button type="button" className="btn w-full" onClick={() => fileRef.current?.click()}>Rasm yuklash</button>
          <input ref={fileRef} type="file" accept="image/*" hidden onChange={e => pickImage(e.target.files[0])} />
          <input className="input" placeholder="yoki rasm havolasi" value={isDataUrl ? '' : form.image || ''} onChange={e => setField('image', e.target.value)} />
        </div>
      </div>
      <Select label="Belgi" value={form.badge} onChange={v => setField('badge', v)} options={BADGE_OPTIONS} />
      <button className="btn w-full" onClick={submit}>Saqlash</button>
    </Modal>
  )
}
