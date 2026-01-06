import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { warehousesApi } from '../../services/api'
import Card, { CardHeader, CardTitle, CardContent } from '../../components/common/Card'
import Button from '../../components/common/Button'
import Loading from '../../components/common/Loading'
import Badge from '../../components/common/Badge'
import { EditIcon, TrashIcon, PackageIcon, WarehouseIcon } from '../../components/icons'

export default function WarehouseDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [warehouse, setWarehouse] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchWarehouse = async () => {
      try {
        const data = await warehousesApi.getById(id)
        setWarehouse(data)
      } catch (error) {
        console.error('Failed to fetch warehouse:', error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchWarehouse()
  }, [id])

  const handleDelete = async () => {
    if (confirm('Are you sure you want to delete this warehouse?')) {
      try {
        await warehousesApi.delete(id)
        navigate('/warehouses')
      } catch (error) {
        alert('Failed to delete warehouse')
      }
    }
  }

  if (isLoading) return <Loading />
  if (!warehouse) return <div className="text-center py-8">Warehouse not found</div>

  const capacityPercentage = (warehouse.current_stock / warehouse.max_capacity) * 100

  const rackData = warehouse.racks?.map(rack => ({
    name: rack.name,
    capacity: rack.capacity,
    current: rack.current_stock
  })) || []

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">{warehouse.name}</h1>
          <p className="text-gray-400 mt-1">{warehouse.location}</p>
        </div>
        <div className="flex space-x-2">
          <Link to={`/warehouses/${id}/edit`}>
            <Button variant="secondary" leftIcon={<EditIcon className="w-5 h-5" />}>Edit</Button>
          </Link>
          <Button variant="danger" leftIcon={<TrashIcon className="w-5 h-5" />} onClick={handleDelete}>
            Delete
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader><CardTitle>Capacity</CardTitle></CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-neon">{capacityPercentage.toFixed(1)}%</div>
            <div className="text-gray-400 text-sm mt-2">
              {warehouse.current_stock} / {warehouse.max_capacity}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Racks</CardTitle></CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{warehouse.racks?.length || 0}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Manager</CardTitle></CardHeader>
          <CardContent>
            <div className="text-lg font-semibold">{warehouse.manager}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Status</CardTitle></CardHeader>
          <CardContent>
            <Badge variant={warehouse.status === 'active' ? 'success' : 'danger'} className="text-lg">
              {warehouse.status}
            </Badge>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle>Warehouse Information</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <div><strong className="text-gray-400">Address:</strong> <span className="ml-2">{warehouse.address}</span></div>
            <div><strong className="text-gray-400">Phone:</strong> <span className="ml-2">{warehouse.phone}</span></div>
            <div><strong className="text-gray-400">Email:</strong> <span className="ml-2">{warehouse.email}</span></div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Quick Actions</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            <Link to={`/warehouses/${id}/racks`} className="block">
              <Button variant="ghost" className="w-full justify-start" leftIcon={<WarehouseIcon className="w-5 h-5" />}>
                Manage Racks
              </Button>
            </Link>
            <Link to={`/warehouses/${id}/inventory`} className="block">
              <Button variant="ghost" className="w-full justify-start" leftIcon={<PackageIcon className="w-5 h-5" />}>
                View Inventory
              </Button>
            </Link>
            <Link to={`/warehouses/${id}/transfers`} className="block">
              <Button variant="ghost" className="w-full justify-start" leftIcon={<PackageIcon className="w-5 h-5" />}>
                Transfers
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {rackData.length > 0 && (
        <Card>
          <CardHeader><CardTitle>Rack Capacity Overview</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={rackData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="name" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
                  labelStyle={{ color: '#9ca3af' }}
                />
                <Bar dataKey="current" fill="#00e6a0" name="Current Stock" />
                <Bar dataKey="capacity" fill="#374151" name="Capacity" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}
    </motion.div>
  )
}
