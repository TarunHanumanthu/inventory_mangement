import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { usersApi } from '../../services/api'
import Card from '../../components/common/Card'
import Button from '../../components/common/Button'
import Input, { Select } from '../../components/common/Input'
import Loading from '../../components/common/Loading'

export default function EditUser() {
  const navigate = useNavigate()
  const { id } = useParams()
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', role: '', phone: '', status: 'active' })

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const data = await usersApi.getById(id)
        setFormData(data)
      } catch (error) {
        console.error('Failed to fetch user:', error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchUser()
  }, [id])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSaving(true)
    try {
      await usersApi.update(id, formData)
      navigate('/admin/users')
    } catch (error) {
      alert('Failed to update user')
    } finally {
      setIsSaving(false)
    }
  }

  if (isLoading) return <Loading />

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h1 className="text-3xl font-bold">Edit User</h1>
      <Card>
        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          <Input label="Full Name" required value={formData.name || ''} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
          <Input label="Email" type="email" required value={formData.email || ''} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
          <Input label="Phone" type="tel" value={formData.phone || ''} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
          <Select label="Role" required value={formData.role || ''} onChange={(e) => setFormData({ ...formData, role: e.target.value })}>
            <option value="">Select Role</option>
            <option value="admin">Admin</option>
            <option value="manager">Manager</option>
            <option value="staff">Staff</option>
          </Select>
          <Select label="Status" required value={formData.status || 'active'} onChange={(e) => setFormData({ ...formData, status: e.target.value })}>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </Select>
          <div className="flex space-x-3 pt-4">
            <Button type="submit" isLoading={isSaving}>Save Changes</Button>
            <Button type="button" variant="ghost" onClick={() => navigate('/admin/users')}>Cancel</Button>
          </div>
        </form>
      </Card>
    </motion.div>
  )
}
