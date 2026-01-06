import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { activityLogsApi } from '../../services/api'
import Card from '../../components/common/Card'
import Loading from '../../components/common/Loading'
import { formatDate } from '../../utils/helpers'
import { ClockIcon } from '../../components/icons'

export default function ActivityTimeline() {
  const [logs, setLogs] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const data = await activityLogsApi.getAll({ limit: 50 })
        setLogs(data)
      } catch (error) {
        console.error('Failed to fetch activity logs:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchLogs()
  }, [])

  if (isLoading) return <Loading />

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h1 className="text-3xl font-bold">Activity Timeline</h1>

      <Card>
        <div className="space-y-4">
          {logs.map((log) => (
            <div key={log.id} className="flex items-start space-x-4 p-4 glass rounded-lg hover:bg-white/5 transition-colors">
              <div className="p-2 bg-neon/20 rounded-lg">
                <ClockIcon className="w-5 h-5 text-neon" />
              </div>
              <div className="flex-1">
                <p className="font-medium">
                  <span className="text-neon">{log.user}</span> {log.action} {log.entity}
                </p>
                <p className="text-sm text-gray-400 mt-1">{log.details}</p>
                <p className="text-xs text-gray-500 mt-1">{formatDate(log.created_at, 'datetime')}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </motion.div>
  )
}
