import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { purchasesApi, suppliersApi, productsApi } from '../../services/api'
import Card from '../../components/common/Card'
import Button from '../../components/common/Button'
import Input, { Select, TextArea } from '../../components/common/Input'
import Loading from '../../components/common/Loading'
import { TrashIcon } from '../../components/icons'
import { formatCurrency } from '../../utils/helpers'

export default function EditPO() {
  const navigate = useNavigate()
  const { id } = useParams()
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [suppliers, setSuppliers] = useState([])
  const [products, setProducts] = useState([])
  const [formData, setFormData] = useState({
    supplier_id: '',
    order_date: '',
    expected_date: '',
    notes: '',
    status: 'pending',
    items: []
  })

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [suppliersData, productsData, poData] = await Promise.all([
          suppliersApi.getAll(),
          productsApi.getAll(),
          purchasesApi.getById(id)
        ])
        setSuppliers(suppliersData)
        setProducts(productsData)
        setFormData({
          supplier_id: poData.supplier_id || '',
          order_date: poData.order_date || '',
          expected_date: poData.expected_date || '',
          notes: poData.notes || '',
          status: poData.status || 'pending',
          items: poData.items || []
        })
      } catch (error) {
        console.error('Failed to fetch PO:', error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchData()
  }, [id])

  const addItem = () => {
    setFormData({
      ...formData,
      items: [...formData.items, { product_id: '', quantity: '', unit_price: '' }]
    })
  }

  const removeItem = (index) => {
    setFormData({
      ...formData,
      items: formData.items.filter((_, i) => i !== index)
    })
  }

  const updateItem = (index, field, value) => {
    const newItems = [...formData.items]
    newItems[index][field] = value
    setFormData({ ...formData, items: newItems })
  }

  const totalAmount = formData.items.reduce((sum, item) =>
    sum + (parseFloat(item.quantity || 0) * parseFloat(item.unit_price || 0)), 0
  )

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSaving(true)
    try {
      await purchasesApi.update(id, { ...formData, total_amount: totalAmount })
      navigate('/purchases')
    } catch (error) {
      alert('Failed to update PO')
    } finally {
      setIsSaving(false)
    }
  }

  if (isLoading) return <Loading />

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h1 className="text-3xl font-bold">Edit Purchase Order</h1>

      <Card>
        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          <Select
            label="Supplier"
            required
            value={formData.supplier_id}
            onChange={(e) => setFormData({ ...formData, supplier_id: e.target.value })}
          >
            <option value="">Select Supplier</option>
            {suppliers.map((s) => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </Select>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Order Date"
              type="date"
              required
              value={formData.order_date}
              onChange={(e) => setFormData({ ...formData, order_date: e.target.value })}
            />
            <Input
              label="Expected Delivery Date"
              type="date"
              required
              value={formData.expected_date}
              onChange={(e) => setFormData({ ...formData, expected_date: e.target.value })}
            />
          </div>

          <Select
            label="Status"
            required
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
          >
            <option value="pending">Pending</option>
            <option value="partial">Partial</option>
            <option value="received">Received</option>
            <option value="cancelled">Cancelled</option>
          </Select>

          <TextArea
            label="Notes"
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          />

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-semibold">Items</span>
              <Button type="button" onClick={addItem}>Add Item</Button>
            </div>
            {formData.items.map((item, index) => (
              <div key={index} className="glass-card p-4 rounded-lg space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-semibold">Item {index + 1}</span>
                  <button type="button" onClick={() => removeItem(index)} className="text-red-400 hover:text-red-300">
                    <TrashIcon className="w-5 h-5" />
                  </button>
                </div>
                <Select
                  label="Product"
                  value={item.product_id}
                  onChange={(e) => updateItem(index, 'product_id', e.target.value)}
                >
                  <option value="">Select Product</option>
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>{p.name} - {p.sku}</option>
                  ))}
                </Select>
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="Quantity"
                    type="number"
                    value={item.quantity}
                    onChange={(e) => updateItem(index, 'quantity', e.target.value)}
                  />
                  <Input
                    label="Unit Price"
                    type="number"
                    step="0.01"
                    value={item.unit_price}
                    onChange={(e) => updateItem(index, 'unit_price', e.target.value)}
                  />
                </div>
                {item.quantity && item.unit_price && (
                  <div className="text-right text-gray-400">
                    Subtotal: {formatCurrency(item.quantity * item.unit_price)}
                  </div>
                )}
              </div>
            ))}
            {formData.items.length === 0 && (
              <div className="text-center py-8 text-gray-400">No items added yet</div>
            )}
          </div>

          <div className="glass-card p-4 rounded-lg flex justify-between items-center text-xl font-bold mt-4">
            <span>Total Amount:</span>
            <span className="text-neon">{formatCurrency(totalAmount)}</span>
          </div>

          <div className="flex space-x-3 pt-4">
            <Button type="submit" isLoading={isSaving}>Save Changes</Button>
            <Button type="button" variant="ghost" onClick={() => navigate('/purchases')}>
              Cancel
            </Button>
          </div>
        </form>
      </Card>
    </motion.div>
  )
}
