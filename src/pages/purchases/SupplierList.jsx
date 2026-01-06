import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { suppliersApi } from '../../services/api'
import Card, { CardHeader, CardTitle, CardContent } from '../../components/common/Card'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'
import Table from '../../components/common/Table'
import Loading from '../../components/common/Loading'
import Badge from '../../components/common/Badge'
import { PlusIcon, SearchIcon, EyeIcon, EditIcon } from '../../components/icons'

export default function SupplierList() {
  const [suppliers, setSuppliers] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    const fetchSuppliers = async () => {
      try {
        const data = await suppliersApi.getAll()
        setSuppliers(data)
      } catch (error) {
        console.error('Failed to fetch suppliers:', error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchSuppliers()
  }, [])

  const filteredSuppliers = suppliers.filter(s =>
    s.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.contact_person?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.email?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const columns = [
    { key: 'name', label: 'Supplier Name', sortable: true },
    { key: 'contact_person', label: 'Contact Person', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    { key: 'phone', label: 'Phone', sortable: true },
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
          <Button size="sm" variant="ghost" leftIcon={<EyeIcon className="w-4 h-4" />}>
            View
          </Button>
          <Button size="sm" variant="ghost" leftIcon={<EditIcon className="w-4 h-4" />}>
            Edit
          </Button>
        </div>
      )
    }
  ]

  if (isLoading) return <Loading />

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Suppliers</h1>
        <Link to="/suppliers/new">
          <Button leftIcon={<PlusIcon className="w-5 h-5" />}>Add Supplier</Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader><CardTitle>Total Suppliers</CardTitle></CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-neon">{suppliers.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Active</CardTitle></CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-green-400">
              {suppliers.filter(s => s.status === 'active').length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Inactive</CardTitle></CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-red-400">
              {suppliers.filter(s => s.status === 'inactive').length}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>All Suppliers ({filteredSuppliers.length})</CardTitle>
            <Input
              placeholder="Search suppliers..."
              leftIcon={<SearchIcon className="w-5 h-5" />}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-64"
            />
          </div>
        </CardHeader>
        <CardContent>
          <Table columns={columns} data={filteredSuppliers} />
        </CardContent>
      </Card>
    </motion.div>
  )
}
