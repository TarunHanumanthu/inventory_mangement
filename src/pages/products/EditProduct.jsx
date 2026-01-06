import { useState, useEffect } from 'react'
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
  const [formData, setFormData] = useState({
    name: '',
    sku: '',
    category: '',
    description: '',
    sell_price: '',
    cost_price: '',
    min_stock: ''
  })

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
          <Input 
            label="Product Name" 
            required 
            value={formData.name || ''} 
            onChange={(e) => setFormData({ ...formData, name: e.target.value })} 
          />
          <Input 
            label="SKU" 
            required 
            value={formData.sku || ''} 
            onChange={(e) => setFormData({ ...formData, sku: e.target.value })} 
          />
          <Select 
            label="Category" 
            required 
            value={formData.category || ''} 
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          >
            <option value="">Select Category</option>
            <option value="Electronics">Electronics</option>
            <option value="Furniture">Furniture</option>
            <option value="Office Supplies">Office Supplies</option>
            <option value="Food & Beverage">Food & Beverage</option>
            <option value="Health & Beauty">Health & Beauty</option>
          </Select>
          <TextArea 
            label="Description" 
            value={formData.description || ''} 
            onChange={(e) => setFormData({ ...formData, description: e.target.value })} 
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input 
              label="Sell Price" 
              type="number" 
              step="0.01" 
              required 
              value={formData.sell_price || ''} 
              onChange={(e) => setFormData({ ...formData, sell_price: e.target.value })} 
            />
            <Input 
              label="Cost Price" 
              type="number" 
              step="0.01" 
              required 
              value={formData.cost_price || ''} 
              onChange={(e) => setFormData({ ...formData, cost_price: e.target.value })} 
            />
          </div>
          <Input 
            label="Minimum Stock" 
            type="number" 
            required 
            value={formData.min_stock || ''} 
            onChange={(e) => setFormData({ ...formData, min_stock: e.target.value })} 
          />
          <div className="flex space-x-3">
            <Button type="submit" isLoading={isSaving}>Save Changes</Button>
            <Button type="button" variant="ghost" onClick={() => navigate('/products')}>Cancel</Button>
          </div>
        </form>
      </Card>
    </motion.div>
  )
}
