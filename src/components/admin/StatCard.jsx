import { motion } from 'framer-motion'
import useCountUp from '../../hooks/useCountUp'

export default function StatCard({ label, value, prefix = '', icon: Icon, index = 0 }) {
  const shown = useCountUp(value)
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * .08 }} className="rounded-lg border border-line bg-panel p-5">
      <Icon className="text-brand" size={20} />
      <div className="mt-3 font-display text-2xl">{prefix}{shown.toLocaleString()}</div>
      <div className="text-xs text-zinc-500">{label}</div>
    </motion.div>
  )
}
