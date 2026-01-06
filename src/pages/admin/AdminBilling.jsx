import { motion } from 'framer-motion'
import Card, { CardHeader, CardTitle, CardContent } from '../../components/common/Card'
import Badge from '../../components/common/Badge'
import Button from '../../components/common/Button'
import { formatCurrency, formatDate } from '../../utils/helpers'

export default function AdminBilling() {
  const billingInfo = {
    plan: 'Enterprise',
    status: 'active',
    amount: 299,
    billing_cycle: 'monthly',
    next_billing_date: '2025-01-06',
    payment_method: 'Visa ending in 4242'
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h1 className="text-3xl font-bold">Billing & Subscription</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader><CardTitle>Current Plan</CardTitle></CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-neon">{billingInfo.plan}</div>
            <Badge variant="success" className="mt-2">{billingInfo.status}</Badge>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Monthly Cost</CardTitle></CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{formatCurrency(billingInfo.amount)}</div>
            <div className="text-gray-400 text-sm mt-2">per {billingInfo.billing_cycle}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Next Billing</CardTitle></CardHeader>
          <CardContent>
            <div className="text-xl font-bold">{formatDate(billingInfo.next_billing_date)}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Payment Method</CardTitle></CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold">{billingInfo.payment_method}</p>
              <p className="text-sm text-gray-400">Primary payment method</p>
            </div>
            <Button variant="secondary">Update</Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Billing History</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[1, 2, 3].map(i => (
              <div key={i} className="flex items-center justify-between p-3 glass-card rounded-lg">
                <div>
                  <div className="font-semibold">December 2024</div>
                  <div className="text-sm text-gray-400">Invoice #INV-{1000 + i}</div>
                </div>
                <div className="text-right">
                  <div className="font-bold">{formatCurrency(billingInfo.amount)}</div>
                  <Badge variant="success">Paid</Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
