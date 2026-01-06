import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { productsApi } from '../../services/api'
import Card, { CardHeader, CardTitle, CardContent } from '../../components/common/Card'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'
import Loading from '../../components/common/Loading'
import { formatCurrency, formatDate } from '../../utils/helpers'

export default function ProductPricing() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [priceHistory, setPriceHistory] = useState([])
  const [newPrice, setNewPrice] = useState('')

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await productsApi.getById(id)
        setProduct(data)
        // Mock price history
        setPriceHistory([
          { date: '2024-01-01', price: data.sell_price * 0.9 },
          { date: '2024-03-01', price: data.sell_price * 0.95 },
          { date: '2024-06-01', price: data.sell_price },
        ])
      } catch (error) {
        console.error('Failed to fetch product:', error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchProduct()
  }, [id])

  const handleUpdatePrice = () => {
    if (!newPrice) return
    setPriceHistory([...priceHistory, { date: new Date().toISOString().split('T')[0], price: parseFloat(newPrice) }])
    setProduct({ ...product, sell_price: parseFloat(newPrice) })
    setNewPrice('')
  }

  if (isLoading) return <Loading />
  if (!product) return <div className="text-center py-8">Product not found</div>

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Pricing History</h1>
        <p className="text-gray-400 mt-1">{product.name}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader><CardTitle>Current Price</CardTitle></CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-neon">{formatCurrency(product.sell_price)}</div>
            <div className="text-gray-400 mt-2">Cost: {formatCurrency(product.cost_price)}</div>
            <div className="text-gray-400">Margin: {((product.sell_price - product.cost_price) / product.cost_price * 100).toFixed(1)}%</div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader><CardTitle>Update Price</CardTitle></CardHeader>
          <CardContent>
            <div className="flex space-x-3">
              <Input
                type="number"
                step="0.01"
                placeholder="New price"
                value={newPrice}
                onChange={(e) => setNewPrice(e.target.value)}
              />
              <Button onClick={handleUpdatePrice}>Update</Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Price History</CardTitle></CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={priceHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="date" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip
                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
                labelStyle={{ color: '#9ca3af' }}
              />
              <Line type="monotone" dataKey="price" stroke="#00e6a0" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Price Changes</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-2">
            {priceHistory.map((entry, idx) => (
              <div key={idx} className="flex justify-between items-center py-2 border-b border-gray-700 last:border-0">
                <span className="text-gray-400">{formatDate(entry.date)}</span>
                <span className="font-semibold">{formatCurrency(entry.price)}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
