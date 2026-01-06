import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { usersApi } from '../../services/api'
import Card, { CardHeader, CardTitle, CardContent } from '../../components/common/Card'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'
import Table from '../../components/common/Table'
import Loading from '../../components/common/Loading'
import Badge from '../../components/common/Badge'
import { PlusIcon, SearchIcon, EyeIcon, EditIcon } from '../../components/icons'

export default function Users() {
  const [users, setUsers] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const data = await usersApi.getAll()
        setUsers(data)
      } catch (error) {
        console.error('Failed to fetch users:', error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchUsers()
  }, [])

  const filteredUsers = users.filter(u =>
    u.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.role?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const columns = [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    { key: 'role', label: 'Role', sortable: true, render: (item) => <Badge variant="info">{item.role}</Badge> },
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
        <div className="flex space-x-2">
          <Link to={`/admin/users/${item.id}`}>
            <Button size="sm" variant="ghost" leftIcon={<EyeIcon className="w-4 h-4" />}>View</Button>
          </Link>
          <Link to={`/admin/users/${item.id}/edit`}>
            <Button size="sm" variant="ghost" leftIcon={<EditIcon className="w-4 h-4" />}>Edit</Button>
          </Link>
        </div>
      )
    }
  ]

  if (isLoading) return <Loading />

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Users</h1>
        <Link to="/admin/users/new">
          <Button leftIcon={<PlusIcon className="w-5 h-5" />}>Add User</Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader><CardTitle>Total Users</CardTitle></CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-neon">{users.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Active</CardTitle></CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-green-400">
              {users.filter(u => u.status === 'active').length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Admins</CardTitle></CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">
              {users.filter(u => u.role === 'admin').length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Managers</CardTitle></CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">
              {users.filter(u => u.role === 'manager').length}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>All Users ({filteredUsers.length})</CardTitle>
            <Input
              placeholder="Search users..."
              leftIcon={<SearchIcon className="w-5 h-5" />}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-64"
            />
          </div>
        </CardHeader>
        <CardContent>
          <Table columns={columns} data={filteredUsers} />
        </CardContent>
      </Card>
    </motion.div>
  )
}
