import {
  DollarSign,
  Package,
  ClipboardList,
  AlertTriangle,
} from "lucide-react";
import { useProducts } from "../../context/ProductsContext";
import { useOrders } from "../../context/OrdersContext";
import { LOW_STOCK } from "../../constants";
import StatCard from "./StatCard";
import SalesChart from "./SalesChart";

export default function DashboardTab() {
  const { products } = useProducts();
  const { orders } = useOrders();
  const lowStock = products.filter((p) => p.stock < LOW_STOCK);
  const stats = [
    {
      label: "Daromad",
      value: orders.reduce((s, o) => s + o.total, 0),
      prefix: "$",
      icon: DollarSign,
    },
    { label: "Buyurtmalar", value: orders.length, icon: ClipboardList },
    { label: "Mahsulotlar", value: products.length, icon: Package },
    { label: "Kam qolgan", value: lowStock.length, icon: AlertTriangle },
  ];
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s, i) => (
          <StatCard key={s.label} index={i} {...s} />
        ))}
      </div>
      <SalesChart />
      {lowStock.length > 0 && (
        <p className="mt-4 text-sm text-zinc-400">
          Omborda kam qolgan: {lowStock.map((p) => p.name).join(", ")}
        </p>
      )}
    </>
  );
}
