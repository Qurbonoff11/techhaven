import { motion } from 'framer-motion'
import { WEEK_DAYS, WEEK_SALES } from '../../constants'

export default function SalesChart() {
  return (
    <div className="mt-6 rounded-lg border border-line bg-panel p-5">
      <h3 className="mb-4 text-sm">Haftalik sotuvlar</h3>
      <div className="flex h-44 items-end gap-3">
        {WEEK_SALES.map((h, i) => (
          <div key={WEEK_DAYS[i]} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
            <motion.div initial={{ height: 0 }} animate={{ height: `${h}%` }} transition={{ delay: .3 + i * .07, type: 'spring', damping: 15 }} className="w-full rounded-t bg-gradient-to-t from-brand/40 to-brand" />
            <span className="text-[10px] text-zinc-500">{WEEK_DAYS[i]}</span>
          </div>))}
      </div>
    </div>
  )
}
