import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { rolesApi } from '../../services/api'
import Card, { CardHeader, CardTitle, CardContent } from '../../components/common/Card'
import Button from '../../components/common/Button'
import Input, { TextArea, Checkbox } from '../../components/common/Input'

const AVAILABLE_PERMISSIONS = [
  'products.view', 'products.create', 'products.edit', 'products.delete',
  'warehouses.view', 'warehouses.create', 'warehouses.edit', 'warehouses.delete',
  'purchases.view', 'purchases.create', 'purchases.edit', 'purchases.delete',
  'users.view', 'users.create', 'users.edit', 'users.delete',
  'reports.view', 'settings.manage'
]

export default function AddRole() {
  const navigate = useNavigate()
  const [isSaving, setIsSaving] = useState(false)
  const [formData, setFormData] = useState({ name: '', description: '', permissions: [] })

  const handlePermissionToggle = (permission) => {
    setFormData({
      ...formData,
      permissions: formData.permissions.includes(permission)
        ? formData.permissions.filter(p => p !== permission)
        : [...formData.permissions, permission]
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSaving(true)
    try {
      await rolesApi.create(formData)
      navigate('/admin/roles')
    } catch (error) {
      alert('Failed to create role')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h1 className="text-3xl font-bold">Add New Role</h1>
      <Card>
        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          <Input label="Role Name" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
          <TextArea label="Description" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
          <Card>
            <CardHeader><CardTitle>Permissions</CardTitle></CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                {AVAILABLE_PERMISSIONS.map(permission => (
                  <Checkbox
                    key={permission}
                    label={permission}
                    checked={formData.permissions.includes(permission)}
                    onChange={() => handlePermissionToggle(permission)}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
          <div className="flex space-x-3 pt-4">
            <Button type="submit" isLoading={isSaving}>Create Role</Button>
            <Button type="button" variant="ghost" onClick={() => navigate('/admin/roles')}>Cancel</Button>
          </div>
        </form>
      </Card>
    </motion.div>
  )
}
