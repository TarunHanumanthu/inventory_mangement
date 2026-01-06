import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { warehousesApi } from '../../services/api'
import Card from '../../components/common/Card'
import Button from '../../components/common/Button'
import Input, { TextArea, Select } from '../../components/common/Input'
import Loading from '../../components/common/Loading'

export default function EditWarehouse() {
  const navigate = useNavigate()
  const { id } = useParams()
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    address: '',
    manager: '',
    phone: '',
    email: '',
    max_capacity: '',
    status: 'active'
  })

  useEffect(() => {
    const fetchWarehouse = async () => {
      try {
        const data = await warehousesApi.getById(id)
        setFormData(data)
      } catch (error) {
        console.error('Failed to fetch warehouse:', error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchWarehouse()
  }, [id])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSaving(true)
    try {
      await warehousesApi.update(id, formData)
      navigate('/warehouses')
    } catch (error) {
      alert('Failed to update warehouse')
    } finally {
      setIsSaving(false)
    }
  }

  if (isLoading) return <Loading />

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h1 className="text-3xl font-bold">Edit Warehouse</h1>

      <Card>
        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Warehouse Name"
              required
              value={formData.name || ''}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
            <Input
              label="Location"
              required
              value={formData.location || ''}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            />
          </div>

          <TextArea
            label="Address"
            required
            value={formData.address || ''}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Manager"
              required
              value={formData.manager || ''}
              onChange={(e) => setFormData({ ...formData, manager: e.target.value })}
            />
            <Input
              label="Phone"
              type="tel"
              required
              value={formData.phone || ''}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Email"
              type="email"
              required
              value={formData.email || ''}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
            <Input
              label="Max Capacity"
              type="number"
              required
              value={formData.max_capacity || ''}
              onChange={(e) => setFormData({ ...formData, max_capacity: e.target.value })}
            />
          </div>

          <Select
            label="Status"
            required
            value={formData.status || 'active'}
            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </Select>

          <div className="flex space-x-3 pt-4">
            <Button type="submit" isLoading={isSaving}>Save Changes</Button>
            <Button type="button" variant="ghost" onClick={() => navigate('/warehouses')}>
              Cancel
            </Button>
          </div>
        </form>
      </Card>
    </motion.div>
  )
}
