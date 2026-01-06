import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { productsApi } from '../../services/api'
import Card from '../../components/common/Card'
import Button from '../../components/common/Button'
import Input, { TextArea, Select } from '../../components/common/Input'

export default function AddProduct() {
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    sku: '',
    category: '',
    description: '',
    sell_price: '',
    cost_price: '',
    min_stock: '',
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      await productsApi.create(formData)
      navigate('/products')
    } catch (error) {
      console.error('Failed to create product:', error)
      alert('Failed to create product')
    } finally {
      setIsLoading(false)
    }
  }

  const categories = [
    { value: 'Electronics', label: 'Electronics' },
    { value: 'Accessories', label: 'Accessories' },
    { value: 'Storage', label: 'Storage' },
    { value: 'Furniture', label: 'Furniture' },
  ]

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h1 className="text-3xl font-bold">Add New Product</h1>

      <Card>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Product Name"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
            <Input
              label="SKU"
              required
              value={formData.sku}
              onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
            />
          </div>

          <Select
            label="Category"
            required
            options={categories}
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          />

          <TextArea
            label="Description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input
              label="Sell Price"
              type="number"
              step="0.01"
              required
              value={formData.sell_price}
              onChange={(e) => setFormData({ ...formData, sell_price: e.target.value })}
            />
            <Input
              label="Cost Price"
              type="number"
              step="0.01"
              required
              value={formData.cost_price}
              onChange={(e) => setFormData({ ...formData, cost_price: e.target.value })}
            />
            <Input
              label="Minimum Stock"
              type="number"
              required
              value={formData.min_stock}
              onChange={(e) => setFormData({ ...formData, min_stock: e.target.value })}
            />
          </div>

          <div className="flex space-x-3">
            <Button type="submit" isLoading={isLoading}>Create Product</Button>
            <Button type="button" variant="ghost" onClick={() => navigate('/products')}>Cancel</Button>
          </div>
        </form>
      </Card>
    </motion.div>
  )
}
