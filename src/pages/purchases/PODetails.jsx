import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { jsPDF } from 'jspdf'
import { purchasesApi } from '../../services/api'
import Card, { CardHeader, CardTitle, CardContent } from '../../components/common/Card'
import Button from '../../components/common/Button'
import Loading from '../../components/common/Loading'
import Badge from '../../components/common/Badge'
import Table from '../../components/common/Table'
import { EditIcon, DownloadIcon, TrashIcon } from '../../components/icons'
import { formatCurrency, formatDate } from '../../utils/helpers'

export default function PODetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [po, setPo] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchPO = async () => {
      try {
        const data = await purchasesApi.getById(id)
        setPo(data)
      } catch (error) {
        console.error('Failed to fetch PO:', error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchPO()
  }, [id])

  const handleDelete = async () => {
    if (confirm('Are you sure you want to delete this purchase order?')) {
      try {
        await purchasesApi.delete(id)
        navigate('/purchases')
      } catch (error) {
        alert('Failed to delete PO')
      }
    }
  }

  const handleDownloadPDF = () => {
    const doc = new jsPDF()
    doc.setFontSize(20)
    doc.text('Purchase Order', 20, 20)
    doc.setFontSize(12)
    doc.text(`PO Number: ${po.po_number}`, 20, 35)
    doc.text(`Supplier: ${po.supplier}`, 20, 45)
    doc.text(`Date: ${formatDate(po.order_date)}`, 20, 55)
    doc.text(`Total: ${formatCurrency(po.total_amount)}`, 20, 65)
    doc.save(`PO-${po.po_number}.pdf`)
  }

  if (isLoading) return <Loading />
  if (!po) return <div className="text-center py-8">Purchase order not found</div>

  const columns = [
    { key: 'product', label: 'Product', sortable: true },
    { key: 'quantity', label: 'Ordered Qty', sortable: true },
    { key: 'received_qty', label: 'Received Qty', sortable: true },
    { key: 'unit_price', label: 'Unit Price', sortable: true, render: (item) => formatCurrency(item.unit_price) },
    {
      key: 'total',
      label: 'Total',
      sortable: true,
      render: (item) => formatCurrency(item.quantity * item.unit_price)
    }
  ]

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Purchase Order</h1>
          <p className="text-gray-400 mt-1">{po.po_number}</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="secondary" leftIcon={<DownloadIcon className="w-5 h-5" />} onClick={handleDownloadPDF}>
            Download PDF
          </Button>
          {po.status !== 'received' && (
            <Link to={`/purchases/${id}/edit`}>
              <Button variant="secondary" leftIcon={<EditIcon className="w-5 h-5" />}>Edit</Button>
            </Link>
          )}
          <Button variant="danger" leftIcon={<TrashIcon className="w-5 h-5" />} onClick={handleDelete}>
            Delete
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader><CardTitle>Status</CardTitle></CardHeader>
          <CardContent>
            <Badge
              variant={
                po.status === 'received' ? 'success' :
                po.status === 'partial' ? 'warning' :
                'info'
              }
              className="text-lg"
            >
              {po.status}
            </Badge>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Total Amount</CardTitle></CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-neon">{formatCurrency(po.total_amount)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Order Date</CardTitle></CardHeader>
          <CardContent>
            <div className="text-xl">{formatDate(po.order_date)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Expected Date</CardTitle></CardHeader>
          <CardContent>
            <div className="text-xl">{formatDate(po.expected_date)}</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle>Purchase Order Details</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <div><strong className="text-gray-400">Supplier:</strong> <span className="ml-2">{po.supplier}</span></div>
            <div><strong className="text-gray-400">PO Number:</strong> <span className="ml-2">{po.po_number}</span></div>
            <div><strong className="text-gray-400">Order Date:</strong> <span className="ml-2">{formatDate(po.order_date)}</span></div>
            <div><strong className="text-gray-400">Expected Date:</strong> <span className="ml-2">{formatDate(po.expected_date)}</span></div>
            {po.notes && (
              <div><strong className="text-gray-400">Notes:</strong> <p className="mt-2 text-gray-300">{po.notes}</p></div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Quick Actions</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            {po.status !== 'received' && (
              <Link to={`/purchases/receive/${id}`} className="block">
                <Button className="w-full">Receive Items</Button>
              </Link>
            )}
            <Button variant="ghost" className="w-full" onClick={handleDownloadPDF}>
              Download PDF
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Items ({po.items?.length || 0})</CardTitle></CardHeader>
        <CardContent>
          {po.items && po.items.length > 0 ? (
            <Table columns={columns} data={po.items} />
          ) : (
            <div className="text-center py-8 text-gray-400">No items found</div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  )
}
