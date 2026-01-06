import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { warehousesApi, activityLogsApi } from '../../services/api'
import Card, { CardHeader, CardTitle, CardContent } from '../../components/common/Card'
import Loading from '../../components/common/Loading'
import Badge from '../../components/common/Badge'
import { formatDate } from '../../utils/helpers'
import { PackageIcon, UserIcon, WarehouseIcon, EditIcon } from '../../components/icons'

export default function WarehouseActivity() {
  const { id } = useParams()
  const [warehouse, setWarehouse] = useState(null)
  const [activities, setActivities] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [warehouseData, logsData] = await Promise.all([
          warehousesApi.getById(id),
          activityLogsApi.getAll()
        ])
        setWarehouse(warehouseData)
        // Filter activities related to this warehouse
        const warehouseActivities = logsData.filter(log => 
          log.module === 'Warehouse' || log.action.includes(warehouseData.name)
        )
        setActivities(warehouseActivities)
      } catch (error) {
        console.error('Failed to fetch data:', error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchData()
  }, [id])

  const getIcon = (module) => {
    switch (module) {
      case 'Product': return <PackageIcon className="w-5 h-5 text-blue-400" />
      case 'User': return <UserIcon className="w-5 h-5 text-green-400" />
      case 'Warehouse': return <WarehouseIcon className="w-5 h-5 text-purple-400" />
      default: return <EditIcon className="w-5 h-5 text-gray-400" />
    }
  }

  if (isLoading) return <Loading />
  if (!warehouse) return <div className="text-center py-8">Warehouse not found</div>

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Warehouse Activity</h1>
        <p className="text-gray-400 mt-1">{warehouse.name}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader><CardTitle>Total Activities</CardTitle></CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-neon">{activities.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Today</CardTitle></CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">
              {activities.filter(a => {
                const today = new Date().toDateString()
                return new Date(a.timestamp).toDateString() === today
              }).length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>This Week</CardTitle></CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">
              {activities.filter(a => {
                const weekAgo = new Date()
                weekAgo.setDate(weekAgo.getDate() - 7)
                return new Date(a.timestamp) > weekAgo
              }).length}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Activity Timeline</CardTitle>
        </CardHeader>
        <CardContent>
          {activities.length === 0 ? (
            <div className="text-center py-12 text-gray-400">No activities found</div>
          ) : (
            <div className="space-y-4">
              {activities.map((activity) => (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-start space-x-4 p-4 glass-card rounded-lg hover:shadow-neon transition-shadow"
                >
                  <div className="mt-1">{getIcon(activity.module)}</div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-semibold text-lg">{activity.action}</p>
                        <p className="text-sm text-gray-400 mt-1">by {activity.user}</p>
                      </div>
                      <Badge variant="info">{activity.module}</Badge>
                    </div>
                    <div className="flex items-center space-x-4 mt-3 text-sm text-gray-500">
                      <span>{formatDate(activity.timestamp, 'datetime')}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  )
}
