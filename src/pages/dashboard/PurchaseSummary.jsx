import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { purchasesApi } from '../../services/api'
import Card from '../../components/common/Card'
import Table from '../../components/common/Table'
import Loading from '../../components/common/Loading'
import { StatusBadge } from '../../components/common/Badge'
import { formatCurrency, formatDate } from '../../utils/helpers'

export default function PurchaseSummary() {
  const [orders, setOrders] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await purchasesApi.getAll()
        setOrders(data)
      } catch (error) {
        console.error('Failed to fetch purchase orders:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchOrders()
  }, [])

  if (isLoading) return <Loading />

  const columns = [
    { header: 'PO Number', key: 'po_number', sortable: true },
    { header: 'Supplier', key: 'supplier_name', sortable: true },
    { header: 'Order Date', key: 'order_date', sortable: true, render: (val) => formatDate(val) },
    { header: 'Expected Date', key: 'expected_date', sortable: true, render: (val) => formatDate(val) },
    { header: 'Amount', key: 'total_amount', sortable: true, render: (val) => formatCurrency(val) },
    { header: 'Status', key: 'status', render: (val) => <StatusBadge status={val} /> },
  ]

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h1 className="text-3xl font-bold">Purchase Summary</h1>

      <Card>
        <Table columns={columns} data={orders} onRowClick={(row) => window.location.href = `/purchases/${row.id}`} />
      </Card>
    </motion.div>
  )
}
