import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { warehousesApi, productsApi } from '../../services/api'
import Card, { CardHeader, CardTitle, CardContent } from '../../components/common/Card'
import Input from '../../components/common/Input'
import Table from '../../components/common/Table'
import Loading from '../../components/common/Loading'
import Badge from '../../components/common/Badge'
import { SearchIcon } from '../../components/icons'
import { formatCurrency } from '../../utils/helpers'

export default function WarehouseInventory() {
  const { id } = useParams()
  const [warehouse, setWarehouse] = useState(null)
  const [products, setProducts] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [warehouseData, productsData] = await Promise.all([
          warehousesApi.getById(id),
          productsApi.getAll()
        ])
        setWarehouse(warehouseData)
        // Filter products that have stock in this warehouse
        const inventoryProducts = productsData.filter(p => 
          p.stocks?.some(s => s.warehouse === warehouseData.name)
        ).map(p => ({
          ...p,
          warehouse_stock: p.stocks?.find(s => s.warehouse === warehouseData.name)?.quantity || 0
        }))
        setProducts(inventoryProducts)
      } catch (error) {
        console.error('Failed to fetch data:', error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchData()
  }, [id])

  const filteredProducts = products.filter(p =>
    p.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.sku?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const columns = [
    { key: 'name', label: 'Product', sortable: true },
    { key: 'sku', label: 'SKU', sortable: true },
    { key: 'category', label: 'Category', sortable: true },
    { 
      key: 'warehouse_stock', 
      label: 'Stock', 
      sortable: true,
      render: (item) => (
        <Badge variant={item.warehouse_stock <= item.min_stock ? 'danger' : 'success'}>
          {item.warehouse_stock}
        </Badge>
      )
    },
    { key: 'sell_price', label: 'Price', sortable: true, render: (item) => formatCurrency(item.sell_price) },
    {
      key: 'value',
      label: 'Total Value',
      sortable: true,
      render: (item) => formatCurrency(item.warehouse_stock * item.sell_price)
    }
  ]

  if (isLoading) return <Loading />
  if (!warehouse) return <div className="text-center py-8">Warehouse not found</div>

  const totalValue = filteredProducts.reduce((sum, p) => sum + (p.warehouse_stock * p.sell_price), 0)

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Warehouse Inventory</h1>
        <p className="text-gray-400 mt-1">{warehouse.name}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader><CardTitle>Total Products</CardTitle></CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-neon">{products.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Total Units</CardTitle></CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">
              {products.reduce((sum, p) => sum + p.warehouse_stock, 0)}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Total Value</CardTitle></CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-neon">{formatCurrency(totalValue)}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Products ({filteredProducts.length})</CardTitle>
            <Input
              placeholder="Search products..."
              leftIcon={<SearchIcon className="w-5 h-5" />}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-64"
            />
          </div>
        </CardHeader>
        <CardContent>
          <Table 
            columns={columns} 
            data={filteredProducts}
            onRowClick={(product) => window.location.href = `/products/${product.id}`}
          />
        </CardContent>
      </Card>
    </motion.div>
  )
}
