import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { purchasesApi, suppliersApi, productsApi } from '../../services/api'
import Card, { CardHeader, CardTitle, CardContent } from '../../components/common/Card'
import Button from '../../components/common/Button'
import Input, { Select, TextArea } from '../../components/common/Input'
import Loading from '../../components/common/Loading'
import { PlusIcon, TrashIcon } from '../../components/icons'
import { formatCurrency } from '../../utils/helpers'

export default function CreatePO() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [suppliers, setSuppliers] = useState([])
  const [products, setProducts] = useState([])
  
  const [formData, setFormData] = useState({
    supplier_id: '',
    order_date: new Date().toISOString().split('T')[0],
    expected_date: '',
    notes: '',
    items: []
  })

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [suppliersData, productsData] = await Promise.all([
          suppliersApi.getAll(),
          productsApi.getAll()
        ])
        setSuppliers(suppliersData)
        setProducts(productsData)
      } catch (error) {
        console.error('Failed to fetch data:', error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchData()
  }, [])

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

  const handleSubmit = async () => {
    setIsSaving(true)
    try {
      const total = formData.items.reduce((sum, item) => sum + (item.quantity * item.unit_price), 0)
      await purchasesApi.create({ ...formData, total_amount: total, status: 'pending' })
      navigate('/purchases')
    } catch (error) {
      alert('Failed to create PO')
    } finally {
      setIsSaving(false)
    }
  }

  if (isLoading) return <Loading />

  const totalAmount = formData.items.reduce((sum, item) => 
    sum + (parseFloat(item.quantity || 0) * parseFloat(item.unit_price || 0)), 0
  )

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h1 className="text-3xl font-bold">Create Purchase Order</h1>

      <div className="flex items-center space-x-4 mb-6">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center">
            <div className={`
              w-10 h-10 rounded-full flex items-center justify-center font-bold
              ${step >= s ? 'bg-neon text-black' : 'bg-gray-700 text-gray-400'}
            `}>
              {s}
            </div>
            {s < 3 && <div className={`w-16 h-1 ${step > s ? 'bg-neon' : 'bg-gray-700'}`} />}
          </div>
        ))}
      </div>

      {step === 1 && (
        <Card>
          <CardHeader><CardTitle>Step 1: Supplier Information</CardTitle></CardHeader>
          <CardContent className="space-y-4">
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
            <div className="grid grid-cols-2 gap-4">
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
            <TextArea
              label="Notes"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            />
            <Button onClick={() => setStep(2)} disabled={!formData.supplier_id || !formData.expected_date}>
              Next Step
            </Button>
          </CardContent>
        </Card>
      )}

      {step === 2 && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Step 2: Add Items</CardTitle>
              <Button onClick={addItem} leftIcon={<PlusIcon className="w-5 h-5" />}>Add Item</Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {formData.items.map((item, index) => (
              <div key={index} className="glass-card p-4 rounded-lg space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-semibold">Item {index + 1}</span>
                  <button onClick={() => removeItem(index)} className="text-red-400 hover:text-red-300">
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
            <div className="flex space-x-3 pt-4">
              <Button variant="ghost" onClick={() => setStep(1)}>Previous</Button>
              <Button onClick={() => setStep(3)} disabled={formData.items.length === 0}>Next Step</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {step === 3 && (
        <Card>
          <CardHeader><CardTitle>Step 3: Review & Submit</CardTitle></CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="font-semibold text-lg mb-2">Supplier Information</h3>
              <div className="glass-card p-4 rounded-lg space-y-2">
                <div><strong>Supplier:</strong> {suppliers.find(s => s.id === parseInt(formData.supplier_id))?.name}</div>
                <div><strong>Order Date:</strong> {formData.order_date}</div>
                <div><strong>Expected Date:</strong> {formData.expected_date}</div>
                {formData.notes && <div><strong>Notes:</strong> {formData.notes}</div>}
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Items ({formData.items.length})</h3>
              <div className="space-y-2">
                {formData.items.map((item, index) => {
                  const product = products.find(p => p.id === parseInt(item.product_id))
                  return (
                    <div key={index} className="glass-card p-4 rounded-lg flex justify-between items-center">
                      <div>
                        <div className="font-semibold">{product?.name}</div>
                        <div className="text-sm text-gray-400">Qty: {item.quantity} × {formatCurrency(item.unit_price)}</div>
                      </div>
                      <div className="text-lg font-bold">{formatCurrency(item.quantity * item.unit_price)}</div>
                    </div>
                  )
                })}
              </div>
            </div>
            <div className="glass-card p-4 rounded-lg flex justify-between items-center text-xl font-bold">
              <span>Total Amount:</span>
              <span className="text-neon">{formatCurrency(totalAmount)}</span>
            </div>
            <div className="flex space-x-3">
              <Button variant="ghost" onClick={() => setStep(2)}>Previous</Button>
              <Button onClick={handleSubmit} isLoading={isSaving}>Create Purchase Order</Button>
            </div>
          </CardContent>
        </Card>
      )}
    </motion.div>
  )
}
