const fs = require('fs');
const path = require('path');

// Template for standard list/detail pages
const templates = {
  editProduct: `import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { productsApi } from '../../services/api'
import Card from '../../components/common/Card'
import Button from '../../components/common/Button'
import Input, { TextArea, Select } from '../../components/common/Input'
import Loading from '../../components/common/Loading'

export default function EditProduct() {
  const navigate = useNavigate()
  const { id } = useParams()
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [formData, setFormData] = useState({})

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await productsApi.getById(id)
        setFormData(data)
      } catch (error) {
        console.error('Failed to fetch product:', error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchProduct()
  }, [id])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSaving(true)
    try {
      await productsApi.update(id, formData)
      navigate('/products')
    } catch (error) {
      alert('Failed to update product')
    } finally {
      setIsSaving(false)
    }
  }

  if (isLoading) return <Loading />

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h1 className="text-3xl font-bold">Edit Product</h1>
      <Card>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Product Name" required value={formData.name || ''} 
            onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
          <div className="flex space-x-3">
            <Button type="submit" isLoading={isSaving}>Save Changes</Button>
            <Button type="button" variant="ghost" onClick={() => navigate('/products')}>Cancel</Button>
          </div>
        </form>
      </Card>
    </motion.div>
  )
}`,

  productDetails: `import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { productsApi } from '../../services/api'
import Card, { CardHeader, CardTitle, CardContent } from '../../components/common/Card'
import Button from '../../components/common/Button'
import Loading from '../../components/common/Loading'
import Badge from '../../components/common/Badge'
import { EditIcon, TrashIcon, ImageIcon } from '../../components/icons'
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
  if (!product) return <div>Product not found</div>

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">{product.name}</h1>
        <div className="flex space-x-2">
          <Link to={\`/products/\${id}/edit\`}>
            <Button variant="secondary" leftIcon={<EditIcon className="w-5 h-5" />}>Edit</Button>
          </Link>
          <Button variant="danger" leftIcon={<TrashIcon className="w-5 h-5" />} onClick={handleDelete}>Delete</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle>Product Information</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div><strong>SKU:</strong> {product.sku}</div>
            <div><strong>Category:</strong> {product.category}</div>
            <div><strong>Description:</strong> {product.description}</div>
            <div><strong>Sell Price:</strong> {formatCurrency(product.sell_price)}</div>
            <div><strong>Cost Price:</strong> {formatCurrency(product.cost_price)}</div>
            <div><strong>Stock:</strong> <Badge variant={product.quantity <= product.min_stock ? 'danger' : 'success'}>{product.quantity}</Badge></div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Quick Actions</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            <Link to={\`/products/\${id}/images\`} className="block">
              <Button variant="ghost" className="w-full" leftIcon={<ImageIcon className="w-5 h-5" />}>Manage Images</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  )
}`
};

// Write the files
const pages = {
  'src/pages/products/EditProduct.jsx': templates.editProduct,
  'src/pages/products/ProductDetails.jsx': templates.productDetails,
};

Object.entries(pages).forEach(([filePath, content]) => {
  const fullPath = path.join(process.cwd(), filePath);
  const dir = path.dirname(fullPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(fullPath, content);
  console.log('Created:', filePath);
});

console.log('✅ Pages generated successfully!');
