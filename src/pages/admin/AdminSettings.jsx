import { useState } from 'react'
import { motion } from 'framer-motion'
import Card, { CardHeader, CardTitle, CardContent } from '../../components/common/Card'
import Button from '../../components/common/Button'
import Input, { Select } from '../../components/common/Input'

export default function AdminSettings() {
  const [isSaving, setIsSaving] = useState(false)
  const [settings, setSettings] = useState({
    company_name: 'Inventory Management',
    currency: 'USD',
    timezone: 'UTC',
    date_format: 'MM/DD/YYYY',
    low_stock_threshold: 10,
    enable_notifications: true,
    enable_2fa: false,
    session_timeout: 30
  })

  const handleSave = async () => {
    setIsSaving(true)
    setTimeout(() => {
      alert('Settings saved successfully!')
      setIsSaving(false)
    }, 1000)
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h1 className="text-3xl font-bold">System Settings</h1>

      <Card>
        <CardHeader><CardTitle>General Settings</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <Input label="Company Name" value={settings.company_name} onChange={(e) => setSettings({ ...settings, company_name: e.target.value })} />
          <div className="grid grid-cols-2 gap-4">
            <Select label="Currency" value={settings.currency} onChange={(e) => setSettings({ ...settings, currency: e.target.value })}>
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
            </Select>
            <Select label="Timezone" value={settings.timezone} onChange={(e) => setSettings({ ...settings, timezone: e.target.value })}>
              <option value="UTC">UTC</option>
              <option value="EST">EST</option>
              <option value="PST">PST</option>
            </Select>
          </div>
          <Select label="Date Format" value={settings.date_format} onChange={(e) => setSettings({ ...settings, date_format: e.target.value })}>
            <option value="MM/DD/YYYY">MM/DD/YYYY</option>
            <option value="DD/MM/YYYY">DD/MM/YYYY</option>
            <option value="YYYY-MM-DD">YYYY-MM-DD</option>
          </Select>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Inventory Settings</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <Input label="Low Stock Threshold" type="number" value={settings.low_stock_threshold} onChange={(e) => setSettings({ ...settings, low_stock_threshold: e.target.value })} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Security Settings</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <Checkbox label="Enable Email Notifications" checked={settings.enable_notifications} onChange={(e) => setSettings({ ...settings, enable_notifications: e.target.checked })} />
          <Checkbox label="Enable Two-Factor Authentication" checked={settings.enable_2fa} onChange={(e) => setSettings({ ...settings, enable_2fa: e.target.checked })} />
          <Input label="Session Timeout (minutes)" type="number" value={settings.session_timeout} onChange={(e) => setSettings({ ...settings, session_timeout: e.target.value })} />
        </CardContent>
      </Card>

      <Button onClick={handleSave} isLoading={isSaving} leftIcon={<SaveIcon className="w-5 h-5" />}>
        Save Settings
      </Button>
    </motion.div>
  )
}
