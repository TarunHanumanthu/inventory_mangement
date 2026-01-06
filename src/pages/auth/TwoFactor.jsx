import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { authApi } from '../../services/api'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'
import { PackageIcon, ShieldIcon } from '../../components/icons'

export default function TwoFactor() {
  const navigate = useNavigate()
  const [code, setCode] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      await authApi.verify2FA(code)
      navigate('/')
    } catch (err) {
      setError(err.message || 'Invalid code')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-neon to-neon2 mb-4">
            <ShieldIcon className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gradient-neon mb-2">Two-Factor Authentication</h1>
          <p className="text-gray-400">Enter the 6-digit code from your authenticator app</p>
        </div>

        <div className="glass-card">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Authentication Code"
              type="text"
              required
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
              placeholder="000000"
              error={error}
              maxLength={6}
              className="text-center text-2xl tracking-widest"
            />

            <Button type="submit" className="w-full" isLoading={isLoading}>
              Verify Code
            </Button>
          </form>

          <div className="mt-6 text-center">
            <button className="text-sm text-neon hover:underline">
              Lost your device? Contact support
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
