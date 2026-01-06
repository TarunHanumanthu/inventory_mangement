import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { purchasesApi } from '../../services/api'
import Card, { CardHeader, CardTitle, CardContent } from '../../components/common/Card'
import Button from '../../components/common/Button'
import Loading from '../../components/common/Loading'
import { DownloadIcon } from '../../components/icons'
import { formatCurrency } from '../../utils/helpers'

export default function PurchaseReport() {
  const [purchases, setPurchases] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchPurchases = async () => {
      try {
        const data = await purchasesApi.getAll()
        setPurchases(data)
      } catch (error) {
        console.error('Failed to fetch purchases:', error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchPurchases()
  }, [])

  const totalSpent = purchases.reduce((sum, p) => sum + p.total_amount, 0)
  const avgOrderValue = purchases.length > 0 ? totalSpent / purchases.length : 0

  const monthlyData = purchases.reduce((acc, p) => {
    const month = new Date(p.order_date).toLocaleDateString('en-US', { month: 'short' })
    const existing = acc.find(item => item.month === month)
    if (existing) {
      existing.amount += p.total_amount
    } else {
      acc.push({ month, amount: p.total_amount })
    }
    return acc
  }, [])

  if (isLoading) return <Loading />

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Purchase Report</h1>
        <Button leftIcon={<DownloadIcon className="w-5 h-5" />}>Export PDF</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader><CardTitle>Total Spent</CardTitle></CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-neon">{formatCurrency(totalSpent)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Total Orders</CardTitle></CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">{purchases.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Avg Order Value</CardTitle></CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{formatCurrency(avgOrderValue)}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Monthly Spending Trend</CardTitle></CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="month" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }} />
              <Line type="monotone" dataKey="amount" stroke="#00e6a0" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </motion.div>
  )
}
