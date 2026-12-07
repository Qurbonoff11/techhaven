import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'

export default function Modal({ title, onClose, children }) {
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4">
      <motion.div role="dialog" aria-label={title} onClick={e => e.stopPropagation()} initial={{ scale: .9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: .9 }}
        className="max-h-[90vh] w-full max-w-md space-y-3 overflow-auto rounded-xl border border-line bg-panel p-6">
        <div className="flex justify-between"><h3 className="font-display">{title}</h3><button aria-label="Yopish" onClick={onClose}><X /></button></div>
        {children}
      </motion.div>
    </motion.div>
  )
}
