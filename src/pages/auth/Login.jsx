import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuthStore } from '../../store'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'
import { PackageIcon } from '../../components/icons'

export default function Login() {
  const navigate = useNavigate()
  const { login, isLoading, error } = useAuthStore()
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [formErrors, setFormErrors] = useState({})

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFormErrors({})

    try {
      await login(formData)
      navigate('/')
    } catch (err) {
      setFormErrors({ submit: err.message || 'Login failed' })
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-neon to-neon2 mb-4">
            <PackageIcon className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gradient-neon mb-2">Ultimate Neon Inventory</h1>
          <p className="text-gray-400">Sign in to your account</p>
        </div>

        {/* Form */}
        <div className="glass-card">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email"
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="admin@inventory.com"
              error={formErrors.email}
            />

            <Input
              label="Password"
              type="password"
              required
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              placeholder="••••••••"
              error={formErrors.password}
            />

            {(formErrors.submit || error) && (
              <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">
                {formErrors.submit || error}
              </div>
            )}

            <Button type="submit" className="w-full" isLoading={isLoading}>
              Sign In
            </Button>
          </form>

          <div className="mt-6 space-y-3">
            <Link
              to="/auth/forgot"
              className="block text-center text-sm text-neon hover:underline"
            >
              Forgot your password?
            </Link>

            <div className="text-center text-sm text-gray-400">
              Don't have an account?{' '}
              <Link to="/auth/register" className="text-neon hover:underline">
                Sign up
              </Link>
            </div>
          </div>

          {/* Demo credentials */}
          <div className="mt-6 p-4 bg-neon/5 border border-neon/20 rounded-lg">
            <p className="text-xs text-gray-400 mb-2">Demo Credentials:</p>
            <p className="text-xs text-neon">Email: admin@inventory.com</p>
            <p className="text-xs text-neon">Password: password</p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
