import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { warehousesApi } from '../../services/api'
import Card, { CardHeader, CardTitle, CardContent } from '../../components/common/Card'
import Loading from '../../components/common/Loading'
import Badge from '../../components/common/Badge'

export default function WarehouseCapacity() {
  const [warehouses, setWarehouses] = useState([])
  const [isLoading, setIsLoading] = useState(true)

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

  if (isLoading) return <Loading />

  const warehouseData = warehouses.map(wh => ({
    name: wh.name,
    used: wh.current_stock,
    available: wh.max_capacity - wh.current_stock,
    capacity: wh.max_capacity,
    utilization: ((wh.current_stock / wh.max_capacity) * 100).toFixed(1)
  }))

  const totalCapacity = warehouses.reduce((sum, wh) => sum + wh.max_capacity, 0)
  const totalUsed = warehouses.reduce((sum, wh) => sum + wh.current_stock, 0)
  const overallUtilization = ((totalUsed / totalCapacity) * 100).toFixed(1)

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Warehouse Capacity Overview</h1>
        <p className="text-gray-400 mt-1">Monitor capacity utilization across all warehouses</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader><CardTitle>Overall Utilization</CardTitle></CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-neon">{overallUtilization}%</div>
            <Badge 
              variant={overallUtilization > 90 ? 'danger' : overallUtilization > 70 ? 'warning' : 'success'}
              className="mt-2"
            >
              {overallUtilization > 90 ? 'Critical' : overallUtilization > 70 ? 'High' : 'Normal'}
            </Badge>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Total Warehouses</CardTitle></CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">{warehouses.length}</div>
            <div className="text-gray-400 text-sm mt-2">active</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Used Space</CardTitle></CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">{totalUsed.toLocaleString()}</div>
            <div className="text-gray-400 text-sm mt-2">units</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Total Capacity</CardTitle></CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-neon">{totalCapacity.toLocaleString()}</div>
            <div className="text-gray-400 text-sm mt-2">units</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Warehouse Capacity Comparison</CardTitle></CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={warehouseData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="name" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip
                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
                labelStyle={{ color: '#9ca3af' }}
              />
              <Legend />
              <Bar dataKey="used" fill="#00e6a0" name="Used" />
              <Bar dataKey="available" fill="#374151" name="Available" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Warehouse Utilization Details</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-4">
            {warehouseData.map((wh) => (
              <div key={wh.name} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-semibold">{wh.name}</span>
                  <Badge variant={
                    parseFloat(wh.utilization) > 90 ? 'danger' : 
                    parseFloat(wh.utilization) > 70 ? 'warning' : 
                    'success'
                  }>
                    {wh.utilization}%
                  </Badge>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-3">
                  <div
                    className={`h-3 rounded-full ${
                      parseFloat(wh.utilization) > 90 ? 'bg-red-500' : 
                      parseFloat(wh.utilization) > 70 ? 'bg-yellow-500' : 
                      'bg-neon'
                    }`}
                    style={{ width: `${wh.utilization}%` }}
                  />
                </div>
                <div className="flex justify-between text-sm text-gray-400">
                  <span>Used: {wh.used.toLocaleString()}</span>
                  <span>Capacity: {wh.capacity.toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
