import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { productsApi } from '../../services/api'
import Card from '../../components/common/Card'
import Table from '../../components/common/Table'
import Loading from '../../components/common/Loading'
import Badge from '../../components/common/Badge'
import { AlertIcon } from '../../components/icons'

export default function LowStockAlerts() {
  const [products, setProducts] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await productsApi.getAll({ low_stock: true })
        setProducts(data)
      } catch (error) {
        console.error('Failed to fetch low stock products:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchProducts()
  }, [])

  if (isLoading) return <Loading />

  const columns = [
    { header: 'SKU', key: 'sku', sortable: true },
    { header: 'Name', key: 'name', sortable: true },
    { header: 'Current Stock', key: 'quantity', sortable: true },
    { header: 'Min Stock', key: 'min_stock', sortable: true },
    {
      header: 'Status',
      key: 'quantity',
      render: (qty, row) => (
        <Badge variant={qty === 0 ? 'danger' : 'warning'}>
          {qty === 0 ? 'Out of Stock' : 'Low Stock'}
        </Badge>
      ),
    },
  ]

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center space-x-3">
        <AlertIcon className="w-8 h-8 text-yellow-400" />
        <h1 className="text-3xl font-bold">Low Stock Alerts</h1>
      </div>

      <Card>
        <Table columns={columns} data={products} onRowClick={(row) => window.location.href = `/products/${row.id}`} />
      </Card>

      {products.length === 0 && (
        <div className="text-center py-12 text-gray-400">
          <p>All products are well stocked!</p>
        </div>
      )}
    </motion.div>
  )
}
