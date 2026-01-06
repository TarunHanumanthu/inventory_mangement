import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { productsApi } from '../../services/api'
import Card, { CardHeader, CardTitle, CardContent } from '../../components/common/Card'
import Button from '../../components/common/Button'
import Badge from '../../components/common/Badge'
import Loading from '../../components/common/Loading'
import { WarehouseIcon, AlertIcon } from '../../components/icons'

export default function ProductWarehouses() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await productsApi.getById(id)
        setProduct(data)
      } catch (error) {
        console.error('Failed to fetch product:', error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchProduct()
  }, [id])

  if (isLoading) return <Loading />
  if (!product) return <div className="text-center py-8">Product not found</div>

  const stocks = product.stocks || []
  const totalStock = stocks.reduce((sum, s) => sum + s.quantity, 0)

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Warehouse Stock</h1>
        <p className="text-gray-400 mt-1">{product.name}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader><CardTitle>Total Stock</CardTitle></CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-neon">{totalStock}</div>
            <div className="text-gray-400 mt-2">units across {stocks.length} warehouses</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Minimum Stock</CardTitle></CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">{product.min_stock}</div>
            {totalStock <= product.min_stock && (
              <Badge variant="danger" className="mt-2">
                <AlertIcon className="w-4 h-4 mr-1" />
                Low Stock Alert
              </Badge>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Warehouses</CardTitle></CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">{stocks.length}</div>
            <div className="text-gray-400 mt-2">active locations</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Stock by Warehouse</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {stocks.map((stock, idx) => (
              <div key={idx} className="glass-card p-4 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center">
                    <WarehouseIcon className="w-5 h-5 text-neon mr-2" />
                    <span className="font-semibold">{stock.warehouse}</span>
                  </div>
                  <Badge variant={stock.quantity <= 10 ? 'danger' : 'success'}>
                    {stock.quantity} units
                  </Badge>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-neon h-2 rounded-full"
                    style={{ width: `${(stock.quantity / totalStock) * 100}%` }}
                  />
                </div>
                <div className="text-sm text-gray-400 mt-1">
                  {((stock.quantity / totalStock) * 100).toFixed(1)}% of total stock
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Transfer Stock</CardTitle></CardHeader>
        <CardContent>
          <Button variant="secondary">Initiate Transfer</Button>
        </CardContent>
      </Card>
    </motion.div>
  )
}
