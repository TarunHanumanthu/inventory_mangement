import { useState } from 'react'
import { motion } from 'framer-motion'
import { useAuthStore } from '../../store'
import Card, { CardHeader, CardTitle, CardContent } from '../../components/common/Card'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'

export default function ProfileSettings() {
  const { user } = useAuthStore()
  const [isSaving, setIsSaving] = useState(false)
  const [formData, setFormData] = useState({
    name: user?.name || 'John Doe',
    email: user?.email || 'john@example.com',
    phone: '+1 234 567 8900',
    current_password: '',
    new_password: '',
    confirm_password: ''
  })

  const handleSave = async () => {
    setIsSaving(true)
    setTimeout(() => {
      alert('Profile updated successfully!')
      setIsSaving(false)
    }, 1000)
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h1 className="text-3xl font-bold">Profile Settings</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader><CardTitle>Profile Picture</CardTitle></CardHeader>
          <CardContent>
            <div className="flex flex-col items-center space-y-4">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-neon to-neon2 flex items-center justify-center">
                <UserIcon className="w-16 h-16 text-white" />
              </div>
              <Button variant="secondary">Change Photo</Button>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader><CardTitle>Personal Information</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <Input label="Full Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
            <Input label="Email" type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
            <Input label="Phone" type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Change Password</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <Input label="Current Password" type="password" value={formData.current_password} onChange={(e) => setFormData({ ...formData, current_password: e.target.value })} />
          <Input label="New Password" type="password" value={formData.new_password} onChange={(e) => setFormData({ ...formData, new_password: e.target.value })} />
          <Input label="Confirm New Password" type="password" value={formData.confirm_password} onChange={(e) => setFormData({ ...formData, confirm_password: e.target.value })} />
        </CardContent>
      </Card>

      <Button onClick={handleSave} isLoading={isSaving} leftIcon={<SaveIcon className="w-5 h-5" />}>
        Save Changes
      </Button>
    </motion.div>
  )
}
