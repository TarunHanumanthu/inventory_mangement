import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { rolesApi } from '../../services/api'
import Card, { CardHeader, CardTitle, CardContent } from '../../components/common/Card'
import Button from '../../components/common/Button'
import Table from '../../components/common/Table'
import Loading from '../../components/common/Loading'
import Badge from '../../components/common/Badge'
import { PlusIcon, EditIcon } from '../../components/icons'

export default function Roles() {
  const [roles, setRoles] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchRoles = async () => {
      try {
        const data = await rolesApi.getAll()
        setRoles(data)
      } catch (error) {
        console.error('Failed to fetch roles:', error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchRoles()
  }, [])

  const columns = [
    { key: 'name', label: 'Role Name', sortable: true },
    { key: 'description', label: 'Description', sortable: true },
    { 
      key: 'permissions', 
      label: 'Permissions', 
      sortable: true,
      render: (item) => <Badge variant="info">{item.permissions?.length || 0} permissions</Badge>
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (item) => (
        <Link to={`/admin/roles/${item.id}/edit`}>
          <Button size="sm" variant="ghost" leftIcon={<EditIcon className="w-4 h-4" />}>Edit</Button>
        </Link>
      )
    }
  ]

  if (isLoading) return <Loading />

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Roles & Permissions</h1>
        <Link to="/admin/roles/new">
          <Button leftIcon={<PlusIcon className="w-5 h-5" />}>Add Role</Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader><CardTitle>Total Roles</CardTitle></CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-neon">{roles.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>System Roles</CardTitle></CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">{roles.filter(r => r.is_system).length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Custom Roles</CardTitle></CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">{roles.filter(r => !r.is_system).length}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle>All Roles</CardTitle></CardHeader>
        <CardContent>
          <Table columns={columns} data={roles} />
        </CardContent>
      </Card>
    </motion.div>
  )
}
