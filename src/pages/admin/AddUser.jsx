import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { usersApi, rolesApi } from '../../services/api'
import Card from '../../components/common/Card'
import Button from '../../components/common/Button'
import Input, { Select } from '../../components/common/Input'

export default function AddUser() {
  const navigate = useNavigate()
  const [isSaving, setIsSaving] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: '',
    phone: '',
    status: 'active'
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSaving(true)
    try {
      await usersApi.create(formData)
      navigate('/admin/users')
    } catch (error) {
      alert('Failed to create user')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h1 className="text-3xl font-bold">Add New User</h1>
      <Card>
        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          <Input label="Full Name" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
          <Input label="Email" type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
          <Input label="Password" type="password" required value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} />
          <Input label="Phone" type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
          <Select label="Role" required value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })}>
            <option value="">Select Role</option>
            <option value="admin">Admin</option>
            <option value="manager">Manager</option>
            <option value="staff">Staff</option>
          </Select>
          <Select label="Status" required value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })}>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </Select>
          <div className="flex space-x-3 pt-4">
            <Button type="submit" isLoading={isSaving}>Create User</Button>
            <Button type="button" variant="ghost" onClick={() => navigate('/admin/users')}>Cancel</Button>
          </div>
        </form>
      </Card>
    </motion.div>
  )
}
