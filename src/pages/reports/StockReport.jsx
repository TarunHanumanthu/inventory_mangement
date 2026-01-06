import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { productsApi } from '../../services/api'
import Card, { CardHeader, CardTitle, CardContent } from '../../components/common/Card'
import Button from '../../components/common/Button'
import Loading from '../../components/common/Loading'
import Table from '../../components/common/Table'
import { DownloadIcon } from '../../components/icons'

export default function StockReport() {
  const [products, setProducts] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await productsApi.getAll()
        setProducts(data)
      } catch (error) {
        console.error('Failed to fetch products:', error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchProducts()
  }, [])

  const handleExport = () => {
    const csv = 'Product,SKU,Category,Stock,Status\n' +
      products.map(p => `${p.name},${p.sku},${p.category},${p.quantity},${p.quantity <= p.min_stock ? 'Low' : 'OK'}`).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'stock-report.csv'
    a.click()
  }

  const categoryData = products.reduce((acc, p) => {
    const existing = acc.find(item => item.category === p.category)
    if (existing) {
      existing.stock += p.quantity || 0
    } else {
      acc.push({ category: p.category, stock: p.quantity || 0 })
    }
    return acc
  }, [])

  const columns = [
    { key: 'name', label: 'Product', sortable: true },
    { key: 'sku', label: 'SKU', sortable: true },
    { key: 'category', label: 'Category', sortable: true },
    { key: 'quantity', label: 'Stock', sortable: true }
  ]

  if (isLoading) return <Loading />

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Stock Report</h1>
        <Button onClick={handleExport} leftIcon={<DownloadIcon className="w-5 h-5" />}>Export CSV</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader><CardTitle>Total Products</CardTitle></CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-neon">{products.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Total Stock</CardTitle></CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">{products.reduce((sum, p) => sum + (p.quantity || 0), 0)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Low Stock Items</CardTitle></CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-red-400">
              {products.filter(p => p.quantity <= p.min_stock).length}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Stock by Category</CardTitle></CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="category" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }} />
              <Bar dataKey="stock" fill="#00e6a0" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>All Products</CardTitle></CardHeader>
        <CardContent>
          <Table columns={columns} data={products} />
        </CardContent>
      </Card>
    </motion.div>
  )
}
