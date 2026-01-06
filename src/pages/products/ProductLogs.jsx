import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { productsApi, activityLogsApi } from '../../services/api'
import Card, { CardHeader, CardTitle, CardContent } from '../../components/common/Card'
import Loading from '../../components/common/Loading'
import Badge from '../../components/common/Badge'
import { formatDate } from '../../utils/helpers'
import { PackageIcon, EditIcon, TrashIcon, PlusIcon } from '../../components/icons'

export default function ProductLogs() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [logs, setLogs] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productData, logsData] = await Promise.all([
          productsApi.getById(id),
          activityLogsApi.getAll()
        ])
        setProduct(productData)
        // Filter logs related to this product
        setLogs(logsData.filter(log => log.action.includes(productData.name) || log.action.includes('product')))
      } catch (error) {
        console.error('Failed to fetch data:', error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchData()
  }, [id])

  const getIcon = (action) => {
    if (action.includes('created') || action.includes('added')) return <PlusIcon className="w-5 h-5 text-green-400" />
    if (action.includes('updated') || action.includes('modified')) return <EditIcon className="w-5 h-5 text-blue-400" />
    if (action.includes('deleted') || action.includes('removed')) return <TrashIcon className="w-5 h-5 text-red-400" />
    return <PackageIcon className="w-5 h-5 text-gray-400" />
  }

  if (isLoading) return <Loading />
  if (!product) return <div className="text-center py-8">Product not found</div>

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Activity Logs</h1>
        <p className="text-gray-400 mt-1">{product.name}</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Activity ({logs.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {logs.length === 0 ? (
            <div className="text-center py-12 text-gray-400">No activity logs found</div>
          ) : (
            <div className="space-y-4">
              {logs.map((log) => (
                <div key={log.id} className="flex items-start space-x-4 p-4 glass-card rounded-lg">
                  <div className="mt-1">{getIcon(log.action)}</div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-semibold">{log.action}</p>
                        <p className="text-sm text-gray-400 mt-1">{log.user}</p>
                      </div>
                      <Badge variant="info">{log.module}</Badge>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">{formatDate(log.timestamp, 'datetime')}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  )
}
