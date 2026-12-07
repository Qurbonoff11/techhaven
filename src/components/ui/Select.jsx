import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Check } from 'lucide-react'
import useClickOutside from '../../hooks/useClickOutside'

export default function Select({ value, onChange, options, label, className = '' }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  useClickOutside(ref, () => setOpen(false))
  const current = options.find(o => o[0] === value)

  return (
    <div ref={ref} className={`relative ${className}`} onKeyDown={e => e.key === 'Escape' && setOpen(false)}>
      <button type="button" aria-label={label} aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen(o => !o)} className="input flex items-center justify-between gap-3 text-left">
        <span className="truncate">{current?.[1]}</span>
        <motion.span animate={{ rotate: open ? 180 : 0 }} className="text-zinc-400"><ChevronDown size={16} /></motion.span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul role="listbox" initial={{ opacity: 0, y: -6, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: .15 }}
            className="absolute left-0 right-0 z-30 mt-1 max-h-60 overflow-auto rounded-md border border-line bg-panel p-1 shadow-xl shadow-black/60">
            {options.map(([v, l]) => (
              <li key={v} role="option" aria-selected={v === value}>
                <button type="button" onClick={() => { onChange(v); setOpen(false) }}
                  className={`flex w-full items-center justify-between rounded px-3 py-2 text-left text-sm hover:bg-brand/15 ${v === value ? 'text-brand' : 'text-zinc-200'}`}>
                  {l}{v === value && <Check size={14} />}
                </button>
              </li>))}
          </motion.ul>)}
      </AnimatePresence>
    </div>
  )
}
