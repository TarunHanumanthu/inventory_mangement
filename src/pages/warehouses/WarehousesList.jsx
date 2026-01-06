import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { warehousesApi } from '../../services/api'
import Card, { CardHeader, CardTitle, CardContent } from '../../components/common/Card'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'
import Table from '../../components/common/Table'
import Loading from '../../components/common/Loading'
import Badge from '../../components/common/Badge'
import { PlusIcon, SearchIcon, EyeIcon } from '../../components/icons'

export default function WarehousesList() {
  const [warehouses, setWarehouses] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    const fetchWarehouses = async () => {
      try {
        const data = await warehousesApi.getAll()
        setWarehouses(data)
      } catch (error) {
        console.error('Failed to fetch warehouses:', error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchWarehouses()
  }, [])

  const filteredWarehouses = warehouses.filter(w =>
    w.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    w.city?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const columns = [
    { key: 'name', label: 'Warehouse Name', sortable: true },
    { key: 'city', label: 'Location', sortable: true },
    { key: 'manager', label: 'Manager', sortable: true },
    {
      key: 'capacity',
      label: 'Capacity',
      sortable: true,
      render: (item) => {
        const percentage = (item.current_stock / item.capacity) * 100
        return (
          <div className="w-full">
            <div className="flex justify-between text-sm mb-1">
              <span>{item.current_stock}</span>
              <span className="text-gray-400">{item.capacity}</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div
                className={`h-2 rounded-full ${percentage > 90 ? 'bg-red-500' : percentage > 70 ? 'bg-yellow-500' : 'bg-neon'}`}
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>
        )
      }
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (item) => <Badge variant={item.status === 'active' ? 'success' : 'danger'}>{item.status}</Badge>
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (item) => (
        <Link to={`/warehouses/${item.id}`}>
          <Button size="sm" variant="ghost" leftIcon={<EyeIcon className="w-4 h-4" />}>
            View
          </Button>
        </Link>
      )
    }
  ]

  if (isLoading) return <Loading />

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Warehouses</h1>
        <Link to="/warehouses/add">
          <Button leftIcon={<PlusIcon className="w-5 h-5" />}>Add Warehouse</Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader><CardTitle>Total Warehouses</CardTitle></CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-neon">{warehouses.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Active</CardTitle></CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-green-400">
              {warehouses.filter(w => w.status === 'active').length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Total Capacity</CardTitle></CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">
              {warehouses.reduce((sum, w) => sum + w.max_capacity, 0).toLocaleString()}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Current Stock</CardTitle></CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">
              {warehouses.reduce((sum, w) => sum + w.current_stock, 0).toLocaleString()}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>All Warehouses ({filteredWarehouses.length})</CardTitle>
            <Input
              placeholder="Search warehouses..."
              leftIcon={<SearchIcon className="w-5 h-5" />}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-64"
            />
          </div>
        </CardHeader>
        <CardContent>
          <Table columns={columns} data={filteredWarehouses} />
        </CardContent>
      </Card>
    </motion.div>
  )
}
