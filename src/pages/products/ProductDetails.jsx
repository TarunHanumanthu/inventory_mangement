import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { productsApi } from '../../services/api'
import Card, { CardHeader, CardTitle, CardContent } from '../../components/common/Card'
import Button from '../../components/common/Button'
import Loading from '../../components/common/Loading'
import Badge from '../../components/common/Badge'
import { EditIcon, TrashIcon, ImageIcon, PackageIcon } from '../../components/icons'
import { formatCurrency } from '../../utils/helpers'

export default function ProductDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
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

  const handleDelete = async () => {
    if (confirm('Are you sure you want to delete this product?')) {
      try {
        await productsApi.delete(id)
        navigate('/products')
      } catch (error) {
        alert('Failed to delete product')
      }
    }
  }

  if (isLoading) return <Loading />
  if (!product) return <div className="text-center py-8">Product not found</div>

  const totalStock = product.stocks?.reduce((sum, s) => sum + s.quantity, 0) || product.quantity || 0

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">{product.name}</h1>
        <div className="flex space-x-2">
          <Link to={`/products/${id}/edit`}>
            <Button variant="secondary" leftIcon={<EditIcon className="w-5 h-5" />}>Edit</Button>
          </Link>
          <Button variant="danger" leftIcon={<TrashIcon className="w-5 h-5" />} onClick={handleDelete}>Delete</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle>Product Information</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div><strong className="text-gray-400">SKU:</strong> <span className="ml-2">{product.sku}</span></div>
              <div><strong className="text-gray-400">Category:</strong> <span className="ml-2">{product.category}</span></div>
              <div><strong className="text-gray-400">Sell Price:</strong> <span className="ml-2 text-neon">{formatCurrency(product.sell_price)}</span></div>
              <div><strong className="text-gray-400">Cost Price:</strong> <span className="ml-2">{formatCurrency(product.cost_price)}</span></div>
              <div><strong className="text-gray-400">Total Stock:</strong> 
                <Badge variant={totalStock <= product.min_stock ? 'danger' : 'success'} className="ml-2">
                  {totalStock} units
                </Badge>
              </div>
              <div><strong className="text-gray-400">Min Stock:</strong> <span className="ml-2">{product.min_stock}</span></div>
            </div>
            <div>
              <strong className="text-gray-400">Description:</strong>
              <p className="mt-2 text-gray-300">{product.description}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Quick Actions</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            <Link to={`/products/${id}/images`} className="block">
              <Button variant="ghost" className="w-full justify-start" leftIcon={<ImageIcon className="w-5 h-5" />}>
                Manage Images
              </Button>
            </Link>
            <Link to={`/products/${id}/variants`} className="block">
              <Button variant="ghost" className="w-full justify-start" leftIcon={<PackageIcon className="w-5 h-5" />}>
                Variants
              </Button>
            </Link>
            <Link to={`/products/${id}/warehouses`} className="block">
              <Button variant="ghost" className="w-full justify-start" leftIcon={<PackageIcon className="w-5 h-5" />}>
                Warehouse Stock
              </Button>
            </Link>
            <Link to={`/products/${id}/logs`} className="block">
              <Button variant="ghost" className="w-full justify-start" leftIcon={<PackageIcon className="w-5 h-5" />}>
                Activity Logs
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {product.stocks && product.stocks.length > 0 && (
        <Card>
          <CardHeader><CardTitle>Stock by Warehouse</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-2">
              {product.stocks.map((stock, idx) => (
                <div key={idx} className="flex justify-between items-center py-2 border-b border-gray-700 last:border-0">
                  <span>{stock.warehouse}</span>
                  <Badge variant={stock.quantity <= 10 ? 'warning' : 'success'}>{stock.quantity} units</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </motion.div>
  )
}
