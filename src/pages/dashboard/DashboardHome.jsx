import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { dashboardApi } from '../../services/api'
import Card, { CardHeader, CardTitle, CardContent } from '../../components/common/Card'
import Loading from '../../components/common/Loading'
import { BoxIcon, WarehouseIcon, ShoppingCartIcon, AlertIcon, ArrowUpIcon, ArrowDownIcon } from '../../components/icons'
import { formatCurrency, formatNumber } from '../../utils/helpers'

export default function DashboardHome() {
  const [kpis, setKpis] = useState(null)
  const [salesData, setSalesData] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [kpisData, sales] = await Promise.all([
          dashboardApi.getKPIs(),
          dashboardApi.getSalesData('7d'),
        ])
        setKpis(kpisData)
        setSalesData(sales)
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchData()
  }, [])

  if (isLoading) {
    return <Loading message="Loading dashboard..." />
  }

  const COLORS = ['#00e6a0', '#7c5cff', '#ff6b9d', '#ffd93d']

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gradient-neon mb-2">Dashboard</h1>
        <p className="text-gray-400">Welcome back! Here's what's happening today.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Total Products"
          value={formatNumber(kpis.totalProducts)}
          icon={<BoxIcon className="w-6 h-6" />}
          trend="+12%"
          trendUp={true}
          link="/products"
        />
        <KPICard
          title="Inventory Value"
          value={formatCurrency(kpis.totalValue)}
          icon={<WarehouseIcon className="w-6 h-6" />}
          trend="+8%"
          trendUp={true}
          link="/dashboard/inventory"
        />
        <KPICard
          title="Low Stock Items"
          value={formatNumber(kpis.lowStock)}
          icon={<AlertIcon className="w-6 h-6" />}
          trend="-5%"
          trendUp={false}
          link="/dashboard/alerts"
          variant="warning"
        />
        <KPICard
          title="Pending Orders"
          value={formatNumber(kpis.pendingOrders)}
          icon={<ShoppingCartIcon className="w-6 h-6" />}
          trend="+3%"
          trendUp={true}
          link="/purchases"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Sales Trend (7 Days)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                <XAxis dataKey="date" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#0a1628', 
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '8px'
                  }} 
                />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="sales" 
                  stroke="#00e6a0" 
                  strokeWidth={2}
                  dot={{ fill: '#00e6a0' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Orders Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Orders (7 Days)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                <XAxis dataKey="date" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#0a1628', 
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '8px'
                  }} 
                />
                <Legend />
                <Bar dataKey="orders" fill="#7c5cff" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Quick Links */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <QuickLink to="/products/new" label="Add Product" />
            <QuickLink to="/purchases/new" label="Create PO" />
            <QuickLink to="/warehouses/transfers" label="Transfer Stock" />
            <QuickLink to="/reports/stock" label="View Reports" />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

function KPICard({ title, value, icon, trend, trendUp, link, variant = 'default' }) {
  const colors = {
    default: 'from-neon/20 to-neon2/20 border-neon/30',
    warning: 'from-yellow-500/20 to-orange-500/20 border-yellow-500/30',
  }

  return (
    <Link to={link}>
      <Card hover className={`bg-gradient-to-br ${colors[variant]}`}>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-sm text-gray-400 mb-1">{title}</p>
            <h3 className="text-2xl font-bold mb-2">{value}</h3>
            <div className="flex items-center space-x-1 text-sm">
              {trendUp ? (
                <ArrowUpIcon className="w-4 h-4 text-green-400" />
              ) : (
                <ArrowDownIcon className="w-4 h-4 text-red-400" />
              )}
              <span className={trendUp ? 'text-green-400' : 'text-red-400'}>{trend}</span>
              <span className="text-gray-500">vs last week</span>
            </div>
          </div>
          <div className="p-3 bg-white/5 rounded-lg">
            {icon}
          </div>
        </div>
      </Card>
    </Link>
  )
}

function QuickLink({ to, label }) {
  return (
    <Link to={to}>
      <motion.div
        whileHover={{ scale: 1.05 }}
        className="p-4 glass rounded-lg text-center hover:bg-white/10 transition-all cursor-pointer"
      >
        <p className="text-sm font-medium">{label}</p>
      </motion.div>
    </Link>
  )
}
