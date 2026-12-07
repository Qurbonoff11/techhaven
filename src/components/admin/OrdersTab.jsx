import { useOrders } from '../../context/OrdersContext'
import OrderRow from './OrderRow'

export default function OrdersTab() {
  const { orders } = useOrders()
  return (<>
    <h2 className="mb-4 font-display">Buyurtmalar</h2>
    {orders.length ? <ul className="space-y-3">{orders.map(o => <OrderRow key={o.id} order={o} />)}</ul>
      : <p className="text-sm text-zinc-500">Hali buyurtma yo'q. Do'kondan test buyurtma bering.</p>}
  </>)
}
