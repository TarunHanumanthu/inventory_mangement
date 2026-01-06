import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { purchasesApi } from '../../services/api'
import Card, { CardHeader, CardTitle, CardContent } from '../../components/common/Card'
import Input, { Select } from '../../components/common/Input'
import Table from '../../components/common/Table'
import Loading from '../../components/common/Loading'
import Badge from '../../components/common/Badge'
import { SearchIcon } from '../../components/icons'
import { formatCurrency, formatDate } from '../../utils/helpers'

export default function POHistory() {
  const [pos, setPos] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [dateFilter, setDateFilter] = useState('all')

  useEffect(() => {
    const fetchPOs = async () => {
      try {
        const data = await purchasesApi.getAll()
        // Filter only completed POs
        setPos(data.filter(po => po.status === 'received'))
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
    
    if (dateFilter === 'all') return matchesSearch
    
    const poDate = new Date(po.order_date)
    const today = new Date()
    
    if (dateFilter === '30days') {
      const thirtyDaysAgo = new Date()
      thirtyDaysAgo.setDate(today.getDate() - 30)
      return matchesSearch && poDate >= thirtyDaysAgo
    }
    
    if (dateFilter === '90days') {
      const ninetyDaysAgo = new Date()
      ninetyDaysAgo.setDate(today.getDate() - 90)
      return matchesSearch && poDate >= ninetyDaysAgo
    }
    
    return matchesSearch
  })

  const columns = [
    { key: 'po_number', label: 'PO Number', sortable: true },
    { key: 'supplier_name', label: 'Supplier', sortable: true },
    { key: 'order_date', label: 'Order Date', sortable: true, render: (item) => formatDate(item.order_date) },
    { key: 'received_date', label: 'Received Date', sortable: true, render: (item) => formatDate(item.received_date || item.order_date) },
    { key: 'total_amount', label: 'Total', sortable: true, render: (item) => formatCurrency(item.total_amount) },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: () => <Badge variant="success">Received</Badge>
    }
  ]

  if (isLoading) return <Loading />

  const totalValue = filteredPOs.reduce((sum, po) => sum + po.total_amount, 0)

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h1 className="text-3xl font-bold">Purchase Order History</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader><CardTitle>Completed POs</CardTitle></CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-neon">{pos.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Total Value</CardTitle></CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-neon">{formatCurrency(totalValue)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Average Order</CardTitle></CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              {pos.length > 0 ? formatCurrency(totalValue / pos.length) : '$0.00'}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between flex-wrap gap-4">
            <CardTitle>Order History ({filteredPOs.length})</CardTitle>
            <div className="flex space-x-3">
              <Select value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} className="w-40">
                <option value="all">All Time</option>
                <option value="30days">Last 30 Days</option>
                <option value="90days">Last 90 Days</option>
              </Select>
              <Input
                placeholder="Search orders..."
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
