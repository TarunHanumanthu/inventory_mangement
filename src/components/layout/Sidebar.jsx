import { motion } from 'framer-motion'
import { NavLink } from 'react-router-dom'
import { useUIStore } from '../../store'
import {
  HomeIcon,
  BoxIcon,
  WarehouseIcon,
  ShoppingCartIcon,
  UsersIcon,
  BarChartIcon,
  SettingsIcon,
  HelpCircleIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  PackageIcon,
  TruckIcon,
  FileTextIcon,
  ShieldIcon,
} from '../icons'

const menuItems = [
  {
    title: 'Dashboard',
    icon: HomeIcon,
    path: '/',
    children: [
      { title: 'Overview', path: '/' },
      { title: 'Sales Analytics', path: '/dashboard/sales' },
      { title: 'Inventory Overview', path: '/dashboard/inventory' },
      { title: 'Low Stock Alerts', path: '/dashboard/alerts' },
      { title: 'Purchase Summary', path: '/dashboard/purchases' },
      { title: 'Activity Timeline', path: '/dashboard/activity' },
    ],
  },
  {
    title: 'Products',
    icon: BoxIcon,
    path: '/products',
    children: [
      { title: 'All Products', path: '/products' },
      { title: 'Add Product', path: '/products/new' },
      { title: 'Bulk Upload', path: '/products/bulk' },
    ],
  },
  {
    title: 'Warehouses',
    icon: WarehouseIcon,
    path: '/warehouses',
    children: [
      { title: 'All Warehouses', path: '/warehouses' },
      { title: 'Add Warehouse', path: '/warehouses/new' },
      { title: 'Capacity Overview', path: '/warehouses/capacity' },
      { title: 'Rack Designer', path: '/warehouses/designer' },
    ],
  },
  {
    title: 'Purchases',
    icon: ShoppingCartIcon,
    path: '/purchases',
    children: [
      { title: 'Purchase Orders', path: '/purchases' },
      { title: 'Create PO', path: '/purchases/new' },
      { title: 'PO History', path: '/purchases/history' },
      { title: 'Suppliers', path: '/suppliers' },
    ],
  },
  {
    title: 'Reports',
    icon: BarChartIcon,
    path: '/reports',
    children: [
      { title: 'Stock Report', path: '/reports/stock' },
      { title: 'Purchase Report', path: '/reports/purchases' },
      { title: 'Sales Report', path: '/reports/sales' },
    ],
  },
  {
    title: 'Admin',
    icon: ShieldIcon,
    path: '/admin',
    children: [
      { title: 'Users', path: '/admin/users' },
      { title: 'Roles', path: '/admin/roles' },
      { title: 'Permissions', path: '/admin/permissions' },
      { title: 'Activity Logs', path: '/admin/activity' },
      { title: 'Settings', path: '/admin/settings' },
    ],
  },
  {
    title: 'Settings',
    icon: SettingsIcon,
    path: '/settings',
    children: [
      { title: 'Profile', path: '/settings/profile' },
      { title: 'Theme', path: '/settings/theme' },
    ],
  },
  {
    title: 'Support',
    icon: HelpCircleIcon,
    path: '/support',
    children: [{ title: 'Help Center', path: '/support/help' }],
  },
]

export default function Sidebar() {
  const { sidebarCollapsed, toggleSidebar } = useUIStore()

  return (
    <motion.aside
      initial={false}
      animate={{ width: sidebarCollapsed ? 80 : 280 }}
      className="glass border-r border-glass-border h-screen sticky top-0 flex flex-col custom-scrollbar overflow-y-auto"
    >
      {/* Logo */}
      <div className="p-4 border-b border-glass-border flex items-center justify-between">
        {!sidebarCollapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center space-x-2"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon to-neon2 flex items-center justify-center">
              <PackageIcon className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-gradient-neon">Ultimate</h1>
              <p className="text-xs text-gray-400">Neon Inventory</p>
            </div>
          </motion.div>
        )}
        <button
          onClick={toggleSidebar}
          className="p-2 hover:bg-white/5 rounded-lg transition-colors"
          aria-label="Toggle sidebar"
        >
          {sidebarCollapsed ? (
            <ChevronRightIcon className="w-5 h-5" />
          ) : (
            <ChevronLeftIcon className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => (
          <MenuItem key={item.path} item={item} collapsed={sidebarCollapsed} />
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-glass-border">
        {!sidebarCollapsed ? (
          <div className="text-xs text-gray-400 text-center">
            <p>© 2024 Ultimate Neon Inventory</p>
            <p>v1.0.0</p>
          </div>
        ) : (
          <div className="w-2 h-2 bg-neon rounded-full mx-auto animate-pulse-neon" />
        )}
      </div>
    </motion.aside>
  )
}

function MenuItem({ item, collapsed }) {
  const isActive = location.pathname === item.path || location.pathname.startsWith(item.path + '/')

  if (collapsed) {
    return (
      <NavLink
        to={item.path}
        className={({ isActive }) =>
          `flex items-center justify-center p-3 rounded-lg transition-all ${
            isActive
              ? 'bg-neon/20 text-neon border border-neon/30'
              : 'hover:bg-white/5 text-gray-400 hover:text-white'
          }`
        }
        title={item.title}
      >
        <item.icon className="w-5 h-5" />
      </NavLink>
    )
  }

  return (
    <details open={isActive} className="group">
      <summary className="flex items-center justify-between p-3 rounded-lg cursor-pointer hover:bg-white/5 transition-colors list-none">
        <div className="flex items-center space-x-3">
          <item.icon className={`w-5 h-5 ${isActive ? 'text-neon' : 'text-gray-400'}`} />
          <span className={`font-medium ${isActive ? 'text-neon' : 'text-gray-300'}`}>
            {item.title}
          </span>
        </div>
        <ChevronRightIcon className="w-4 h-4 text-gray-400 group-open:rotate-90 transition-transform" />
      </summary>
      <div className="ml-8 mt-1 space-y-1">
        {item.children?.map((child) => (
          <NavLink
            key={child.path}
            to={child.path}
            className={({ isActive }) =>
              `block px-3 py-2 rounded-lg text-sm transition-colors ${
                isActive
                  ? 'bg-neon/10 text-neon'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`
            }
          >
            {child.title}
          </NavLink>
        ))}
      </div>
    </details>
  )
}
