import { LayoutDashboard, Package, ClipboardList } from 'lucide-react'
import DashboardTab from './DashboardTab'
import ProductsTab from './ProductsTab'
import OrdersTab from './OrdersTab'

export const ADMIN_TABS = [
  { key: 'dash', label: 'Dashboard', icon: LayoutDashboard, Component: DashboardTab },
  { key: 'prod', label: 'Mahsulotlar', icon: Package, Component: ProductsTab },
  { key: 'ord', label: 'Buyurtmalar', icon: ClipboardList, Component: OrdersTab },
]
