import { motion } from "framer-motion";
import { useOrders } from "../../context/OrdersContext";
import { STATUS_TONE } from "../../constants";

export default function OrderRow({ order: o }) {
  const { advanceOrder } = useOrders();
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center justify-between rounded-lg border border-line bg-panel p-4 text-sm"
    >
      <div>
        <div>
          {o.name} · {o.phone}
        </div>
        <div className="text-xs text-zinc-500">
          {o.date} · {o.items} ta mahsulot
        </div>
      </div>
      <div className="flex items-center gap-4">
        <b>${o.total}</b>
        <button
          onClick={() => advanceOrder(o.id)}
          className={`rounded-full px-3 py-1 text-xs ${STATUS_TONE[o.status]}`}
        >
          {o.status}
        </button>
      </div>
    </motion.li>
  );
}
