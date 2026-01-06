import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { purchasesApi } from '../../services/api'
import Card, { CardHeader, CardTitle, CardContent } from '../../components/common/Card'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'
import Loading from '../../components/common/Loading'
import { CheckIcon } from '../../components/icons'
import { formatCurrency } from '../../utils/helpers'

export default function POReceive() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [po, setPo] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [receivedQuantities, setReceivedQuantities] = useState({})

  useEffect(() => {
    const fetchPO = async () => {
      try {
        const data = await purchasesApi.getById(id)
        setPo(data)
        // Initialize received quantities
        const quantities = {}
        data.items?.forEach(item => {
          quantities[item.product] = item.received_qty || 0
        })
        setReceivedQuantities(quantities)
      } catch (error) {
        console.error('Failed to fetch PO:', error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchPO()
  }, [id])

  const handleQuantityChange = (product, value) => {
    setReceivedQuantities({
      ...receivedQuantities,
      [product]: parseInt(value) || 0
    })
  }

  const handleReceive = async () => {
    setIsSaving(true)
    try {
      await purchasesApi.receive(id, receivedQuantities)
      navigate('/purchases')
    } catch (error) {
      alert('Failed to receive items')
    } finally {
      setIsSaving(false)
    }
  }

  if (isLoading) return <Loading />
  if (!po) return <div className="text-center py-8">Purchase order not found</div>

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Receive Purchase Order</h1>
        <p className="text-gray-400 mt-1">{po.po_number}</p>
      </div>

      <Card>
        <CardHeader><CardTitle>PO Information</CardTitle></CardHeader>
        <CardContent className="space-y-2">
          <div><strong>Supplier:</strong> {po.supplier}</div>
          <div><strong>Total Amount:</strong> {formatCurrency(po.total_amount)}</div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Receive Items</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          {po.items?.map((item, index) => (
            <div key={index} className="glass-card p-4 rounded-lg">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <div className="font-semibold text-lg">{item.product}</div>
                  <div className="text-sm text-gray-400">
                    Ordered: {item.quantity} | Already Received: {item.received_qty || 0}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-400">Unit Price</div>
                  <div className="font-semibold">{formatCurrency(item.unit_price)}</div>
                </div>
              </div>
              <Input
                label="Receiving Quantity"
                type="number"
                min="0"
                max={item.quantity - (item.received_qty || 0)}
                value={receivedQuantities[item.product] || 0}
                onChange={(e) => handleQuantityChange(item.product, e.target.value)}
                helperText={`Remaining: ${item.quantity - (item.received_qty || 0)}`}
              />
              {receivedQuantities[item.product] > 0 && (
                <div className="mt-2 p-2 bg-green-500/20 rounded text-green-400 flex items-center">
                  <CheckIcon className="w-4 h-4 mr-2" />
                  Receiving {receivedQuantities[item.product]} units
                </div>
              )}
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="flex space-x-3">
        <Button onClick={handleReceive} isLoading={isSaving} leftIcon={<CheckIcon className="w-5 h-5" />}>
          Confirm Receipt
        </Button>
        <Button variant="ghost" onClick={() => navigate('/purchases')}>
          Cancel
        </Button>
      </div>
    </motion.div>
  )
}
