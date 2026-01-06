import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import { useAuthStore } from './store'
import AppShell from './components/layout/AppShell'
import Loading from './components/common/Loading'

// Auth Pages
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import ForgotPassword from './pages/auth/ForgotPassword'
import ResetPassword from './pages/auth/ResetPassword'
import VerifyEmail from './pages/auth/VerifyEmail'
import TwoFactor from './pages/auth/TwoFactor'

// Dashboard Pages
import DashboardHome from './pages/dashboard/DashboardHome'
import SalesAnalytics from './pages/dashboard/SalesAnalytics'
import InventoryOverview from './pages/dashboard/InventoryOverview'
import LowStockAlerts from './pages/dashboard/LowStockAlerts'
import PurchaseSummary from './pages/dashboard/PurchaseSummary'
import ActivityTimeline from './pages/dashboard/ActivityTimeline'

// Product Pages
import ProductsList from './pages/products/ProductsList'
import AddProduct from './pages/products/AddProduct'
import EditProduct from './pages/products/EditProduct'
import ProductDetails from './pages/products/ProductDetails'
import ProductImages from './pages/products/ProductImages'
import ProductVariants from './pages/products/ProductVariants'
import ProductPricing from './pages/products/ProductPricing'
import ProductWarehouses from './pages/products/ProductWarehouses'
import ProductLogs from './pages/products/ProductLogs'
import ProductBulkUpload from './pages/products/ProductBulkUpload'

// Warehouse Pages
import WarehousesList from './pages/warehouses/WarehousesList'
import AddWarehouse from './pages/warehouses/AddWarehouse'
import WarehouseDetails from './pages/warehouses/WarehouseDetails'
import EditWarehouse from './pages/warehouses/EditWarehouse'
import WarehouseRacks from './pages/warehouses/WarehouseRacks'
import WarehouseInventory from './pages/warehouses/WarehouseInventory'
import WarehouseTransfers from './pages/warehouses/WarehouseTransfers'
import WarehouseCapacity from './pages/warehouses/WarehouseCapacity'
import WarehouseActivity from './pages/warehouses/WarehouseActivity'
import RackDesigner from './pages/warehouses/RackDesigner'

// Purchase Pages
import PurchaseOrders from './pages/purchases/PurchaseOrders'
import CreatePO from './pages/purchases/CreatePO'
import EditPO from './pages/purchases/EditPO'
import PODetails from './pages/purchases/PODetails'
import POReceive from './pages/purchases/POReceive'
import POHistory from './pages/purchases/POHistory'
import SupplierList from './pages/purchases/SupplierList'
import AddSupplier from './pages/purchases/AddSupplier'

// Admin Pages
import Users from './pages/admin/Users'
import AddUser from './pages/admin/AddUser'
import EditUser from './pages/admin/EditUser'
import Roles from './pages/admin/Roles'
import AddRole from './pages/admin/AddRole'
import PermissionMatrix from './pages/admin/PermissionMatrix'
import ActivityLogs from './pages/admin/ActivityLogs'
import AdminSettings from './pages/admin/AdminSettings'
import AuditArchive from './pages/admin/AuditArchive'
import AdminBilling from './pages/admin/AdminBilling'

// Reports & Settings Pages
import StockReport from './pages/reports/StockReport'
import PurchaseReport from './pages/reports/PurchaseReport'
import SalesReport from './pages/reports/SalesReport'
import ProfileSettings from './pages/settings/ProfileSettings'
import ThemeSettings from './pages/settings/ThemeSettings'
import HelpCenter from './pages/support/HelpCenter'

function App() {
  const { isAuthenticated, isLoading, checkAuth } = useAuthStore()

  useEffect(() => {
    checkAuth()
  }, [checkAuth])

  if (isLoading) {
    return <Loading fullScreen message="Initializing..." />
  }

  return (
    <BrowserRouter>
      <AnimatePresence mode="wait">
        <Routes>
          {/* Public Routes */}
          <Route path="/auth/login" element={!isAuthenticated ? <Login /> : <Navigate to="/" />} />
          <Route path="/auth/register" element={!isAuthenticated ? <Register /> : <Navigate to="/" />} />
          <Route path="/auth/forgot" element={<ForgotPassword />} />
          <Route path="/auth/reset" element={<ResetPassword />} />
          <Route path="/auth/verify" element={<VerifyEmail />} />
          <Route path="/auth/2fa" element={<TwoFactor />} />

          {/* Protected Routes */}
          <Route element={isAuthenticated ? <AppShell /> : <Navigate to="/auth/login" />}>
            {/* Dashboard */}
            <Route path="/" element={<DashboardHome />} />
            <Route path="/dashboard/sales" element={<SalesAnalytics />} />
            <Route path="/dashboard/inventory" element={<InventoryOverview />} />
            <Route path="/dashboard/alerts" element={<LowStockAlerts />} />
            <Route path="/dashboard/purchases" element={<PurchaseSummary />} />
            <Route path="/dashboard/activity" element={<ActivityTimeline />} />

            {/* Products */}
            <Route path="/products" element={<ProductsList />} />
            <Route path="/products/new" element={<AddProduct />} />
            <Route path="/products/bulk" element={<ProductBulkUpload />} />
            <Route path="/products/:id" element={<ProductDetails />} />
            <Route path="/products/:id/edit" element={<EditProduct />} />
            <Route path="/products/:id/images" element={<ProductImages />} />
            <Route path="/products/:id/variants" element={<ProductVariants />} />
            <Route path="/products/:id/pricing" element={<ProductPricing />} />
            <Route path="/products/:id/warehouses" element={<ProductWarehouses />} />
            <Route path="/products/:id/logs" element={<ProductLogs />} />

            {/* Warehouses */}
            <Route path="/warehouses" element={<WarehousesList />} />
            <Route path="/warehouses/new" element={<AddWarehouse />} />
            <Route path="/warehouses/capacity" element={<WarehouseCapacity />} />
            <Route path="/warehouses/designer" element={<RackDesigner />} />
            <Route path="/warehouses/:id" element={<WarehouseDetails />} />
            <Route path="/warehouses/:id/edit" element={<EditWarehouse />} />
            <Route path="/warehouses/:id/racks" element={<WarehouseRacks />} />
            <Route path="/warehouses/:id/inventory" element={<WarehouseInventory />} />
            <Route path="/warehouses/:id/transfers" element={<WarehouseTransfers />} />
            <Route path="/warehouses/:id/activity" element={<WarehouseActivity />} />

            {/* Purchases */}
            <Route path="/purchases" element={<PurchaseOrders />} />
            <Route path="/purchases/new" element={<CreatePO />} />
            <Route path="/purchases/:id/edit" element={<EditPO />} />
            <Route path="/purchases/:id" element={<PODetails />} />
            <Route path="/purchases/receive/:id" element={<POReceive />} />
            <Route path="/purchases/history" element={<POHistory />} />
            <Route path="/suppliers" element={<SupplierList />} />
            <Route path="/suppliers/new" element={<AddSupplier />} />

            {/* Admin */}
            <Route path="/admin/users" element={<Users />} />
            <Route path="/admin/users/new" element={<AddUser />} />
            <Route path="/admin/users/:id/edit" element={<EditUser />} />
            <Route path="/admin/roles" element={<Roles />} />
            <Route path="/admin/roles/new" element={<AddRole />} />
            <Route path="/admin/permissions" element={<PermissionMatrix />} />
            <Route path="/admin/activity" element={<ActivityLogs />} />
            <Route path="/admin/settings" element={<AdminSettings />} />
            <Route path="/admin/audit" element={<AuditArchive />} />
            <Route path="/admin/billing" element={<AdminBilling />} />

            {/* Reports */}
            <Route path="/reports/stock" element={<StockReport />} />
            <Route path="/reports/purchases" element={<PurchaseReport />} />
            <Route path="/reports/sales" element={<SalesReport />} />

            {/* Settings */}
            <Route path="/settings/profile" element={<ProfileSettings />} />
            <Route path="/settings/theme" element={<ThemeSettings />} />

            {/* Support */}
            <Route path="/support/help" element={<HelpCenter />} />
          </Route>

          {/* 404 */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </AnimatePresence>
    </BrowserRouter>
  )
}

export default App
