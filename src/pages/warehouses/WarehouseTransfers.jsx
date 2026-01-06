import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { warehousesApi } from '../../services/api'
import Card, { CardHeader, CardTitle, CardContent } from '../../components/common/Card'
import Button from '../../components/common/Button'
import Table from '../../components/common/Table'
import Loading from '../../components/common/Loading'
import Badge from '../../components/common/Badge'
import { PlusIcon } from '../../components/icons'
import { formatDate } from '../../utils/helpers'

export default function WarehouseTransfers() {
  const { id } = useParams()
  const [warehouse, setWarehouse] = useState(null)
  const [transfers, setTransfers] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const warehouseData = await warehousesApi.getById(id)
        setWarehouse(warehouseData)
        
        // Mock transfers data
        setTransfers([
          {
            id: 1,
            product: 'Laptop HP ProBook',
            from: 'Main Warehouse',
            to: 'Branch Warehouse A',
            quantity: 25,
            date: '2024-12-01',
            status: 'completed'
          },
          {
            id: 2,
            product: 'Office Chair',
            from: 'Main Warehouse',
            to: 'Branch Warehouse B',
            quantity: 15,
            date: '2024-12-03',
            status: 'in-transit'
          }
        ])
      } catch (error) {
        console.error('Failed to fetch data:', error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchData()
  }, [id])

  const columns = [
    { key: 'product', label: 'Product', sortable: true },
    { key: 'from', label: 'From', sortable: true },
    { key: 'to', label: 'To', sortable: true },
    { key: 'quantity', label: 'Quantity', sortable: true },
    { 
      key: 'date', 
      label: 'Date', 
      sortable: true, 
      render: (item) => formatDate(item.date) 
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (item) => (
        <Badge variant={
          item.status === 'completed' ? 'success' : 
          item.status === 'in-transit' ? 'warning' : 
          'info'
        }>
          {item.status}
        </Badge>
      )
    }
  ]

  if (isLoading) return <Loading />
  if (!warehouse) return <div className="text-center py-8">Warehouse not found</div>

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Warehouse Transfers</h1>
          <p className="text-gray-400 mt-1">{warehouse.name}</p>
        </div>
        <Button leftIcon={<PlusIcon className="w-5 h-5" />}>New Transfer</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader><CardTitle>Total Transfers</CardTitle></CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-neon">{transfers.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>In Transit</CardTitle></CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-yellow-400">
              {transfers.filter(t => t.status === 'in-transit').length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Completed</CardTitle></CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-green-400">
              {transfers.filter(t => t.status === 'completed').length}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Transfer History</CardTitle>
        </CardHeader>
        <CardContent>
          <Table columns={columns} data={transfers} />
        </CardContent>
      </Card>
    </motion.div>
  )
}
