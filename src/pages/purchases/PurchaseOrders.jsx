import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { purchasesApi } from '../../services/api'
import Card, { CardHeader, CardTitle, CardContent } from '../../components/common/Card'
import Button from '../../components/common/Button'
import Input, { Select } from '../../components/common/Input'
import Table from '../../components/common/Table'
import Loading from '../../components/common/Loading'
import Badge from '../../components/common/Badge'
import { PlusIcon, SearchIcon, EyeIcon } from '../../components/icons'
import { formatCurrency, formatDate } from '../../utils/helpers'

export default function PurchaseOrders() {
  const [pos, setPos] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  useEffect(() => {
    const fetchPOs = async () => {
      try {
        const data = await purchasesApi.getAll()
        setPos(data)
      } catch (error) {
        console.error('Failed to fetch POs:', error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchPOs()
  }, [])

  const filteredPOs = pos.filter(po => {
    const matchesSearch = po.po_number?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      po.supplier_name?.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === 'all' || po.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const columns = [
    { key: 'po_number', label: 'PO Number', sortable: true },
    { key: 'supplier_name', label: 'Supplier', sortable: true },
    { key: 'order_date', label: 'Order Date', sortable: true, render: (item) => formatDate(item.order_date) },
    { key: 'expected_date', label: 'Expected', sortable: true, render: (item) => formatDate(item.expected_date) },
    { key: 'total_amount', label: 'Total', sortable: true, render: (item) => formatCurrency(item.total_amount) },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (item) => (
        <Badge variant={
          item.status === 'received' ? 'success' :
          item.status === 'partial' ? 'warning' :
          item.status === 'pending' ? 'info' :
          'danger'
        }>
          {item.status}
        </Badge>
      )
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (item) => (
        <div className="flex space-x-2">
          <Link to={`/purchases/${item.id}`}>
            <Button size="sm" variant="ghost" leftIcon={<EyeIcon className="w-4 h-4" />}>View</Button>
          </Link>
          {item.status !== 'received' && (
            <Link to={`/purchases/receive/${item.id}`}>
              <Button size="sm">Receive</Button>
            </Link>
          )}
        </div>
      )
    }
  ]

  if (isLoading) return <Loading />

  const stats = {
    total: pos.length,
    pending: pos.filter(p => p.status === 'pending').length,
    partial: pos.filter(p => p.status === 'partial').length,
    received: pos.filter(p => p.status === 'received').length,
    totalValue: pos.reduce((sum, p) => sum + p.total_amount, 0)
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Purchase Orders</h1>
        <Link to="/purchases/new">
          <Button leftIcon={<PlusIcon className="w-5 h-5" />}>Create Purchase Order</Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <Card>
          <CardHeader><CardTitle>Total POs</CardTitle></CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-neon">{stats.total}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Pending</CardTitle></CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-blue-400">{stats.pending}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Partial</CardTitle></CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-yellow-400">{stats.partial}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Received</CardTitle></CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-green-400">{stats.received}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Total Value</CardTitle></CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-neon">{formatCurrency(stats.totalValue)}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between flex-wrap gap-4">
            <CardTitle>All Purchase Orders ({filteredPOs.length})</CardTitle>
            <div className="flex space-x-3">
              <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="w-40">
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="partial">Partial</option>
                <option value="received">Received</option>
              </Select>
              <Input
                placeholder="Search POs..."
                leftIcon={<SearchIcon className="w-5 h-5" />}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-64"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table columns={columns} data={filteredPOs} />
        </CardContent>
      </Card>
    </motion.div>
  )
}
