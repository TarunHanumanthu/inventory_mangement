import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { activityLogsApi } from '../../services/api'
import Card, { CardHeader, CardTitle, CardContent } from '../../components/common/Card'
import Input, { Select } from '../../components/common/Input'
import Table from '../../components/common/Table'
import Loading from '../../components/common/Loading'
import Badge from '../../components/common/Badge'
import { SearchIcon } from '../../components/icons'
import { formatDate } from '../../utils/helpers'

export default function ActivityLogs() {
  const [logs, setLogs] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [moduleFilter, setModuleFilter] = useState('all')

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const data = await activityLogsApi.getAll()
        setLogs(data)
      } catch (error) {
        console.error('Failed to fetch logs:', error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchLogs()
  }, [])

  const filteredLogs = logs.filter(log => {
    const matchesSearch = log.action?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.user?.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesModule = moduleFilter === 'all' || log.module === moduleFilter
    return matchesSearch && matchesModule
  })

  const columns = [
    { key: 'timestamp', label: 'Date/Time', sortable: true, render: (item) => formatDate(item.timestamp, 'datetime') },
    { key: 'user', label: 'User', sortable: true },
    { key: 'action', label: 'Action', sortable: true },
    { key: 'module', label: 'Module', sortable: true, render: (item) => <Badge variant="info">{item.module}</Badge> }
  ]

  if (isLoading) return <Loading />

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h1 className="text-3xl font-bold">Activity Logs</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader><CardTitle>Total Activities</CardTitle></CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-neon">{logs.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Today</CardTitle></CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">
              {logs.filter(l => new Date(l.timestamp).toDateString() === new Date().toDateString()).length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>This Week</CardTitle></CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">
              {logs.filter(l => {
                const weekAgo = new Date()
                weekAgo.setDate(weekAgo.getDate() - 7)
                return new Date(l.timestamp) > weekAgo
              }).length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Unique Users</CardTitle></CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">
              {new Set(logs.map(l => l.user)).size}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between flex-wrap gap-4">
            <CardTitle>All Logs ({filteredLogs.length})</CardTitle>
            <div className="flex space-x-3">
              <Select value={moduleFilter} onChange={(e) => setModuleFilter(e.target.value)} className="w-40">
                <option value="all">All Modules</option>
                <option value="Product">Product</option>
                <option value="Warehouse">Warehouse</option>
                <option value="Purchase">Purchase</option>
                <option value="User">User</option>
              </Select>
              <Input
                placeholder="Search logs..."
                leftIcon={<SearchIcon className="w-5 h-5" />}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-64"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table columns={columns} data={filteredLogs} />
        </CardContent>
      </Card>
    </motion.div>
  )
}
