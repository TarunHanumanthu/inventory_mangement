import { motion } from 'framer-motion'
import { useUIStore } from '../../store'
import Card, { CardHeader, CardTitle, CardContent } from '../../components/common/Card'
import { Select } from '../../components/common/Input'

export default function ThemeSettings() {
  const { theme, setTheme } = useUIStore()
  const [settings, setSettings] = useState({
    theme: theme || 'dark',
    accent_color: 'neon',
    sidebar_position: 'left',
    animation: 'enabled'
  })

  const handleSave = () => {
    setTheme(settings.theme)
    alert('Theme settings saved!')
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h1 className="text-3xl font-bold">Theme Settings</h1>

      <Card>
        <CardHeader><CardTitle>Appearance</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <Select label="Theme Mode" value={settings.theme} onChange={(e) => setSettings({ ...settings, theme: e.target.value })}>
            <option value="dark">Dark</option>
            <option value="light">Light</option>
            <option value="auto">Auto</option>
          </Select>
          <Select label="Accent Color" value={settings.accent_color} onChange={(e) => setSettings({ ...settings, accent_color: e.target.value })}>
            <option value="neon">Neon Green</option>
            <option value="blue">Blue</option>
            <option value="purple">Purple</option>
          </Select>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Layout</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <Select label="Sidebar Position" value={settings.sidebar_position} onChange={(e) => setSettings({ ...settings, sidebar_position: e.target.value })}>
            <option value="left">Left</option>
            <option value="right">Right</option>
          </Select>
          <Select label="Animations" value={settings.animation} onChange={(e) => setSettings({ ...settings, animation: e.target.value })}>
            <option value="enabled">Enabled</option>
            <option value="disabled">Disabled</option>
          </Select>
        </CardContent>
      </Card>

      <Button onClick={handleSave} leftIcon={<SaveIcon className="w-5 h-5" />}>
        Save Theme Settings
      </Button>
    </motion.div>
  )
}
