import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { authApi } from '../../services/api'
import Button from '../../components/common/Button'
import { PackageIcon, CheckIcon, XIcon } from '../../components/icons'
import { Spinner } from '../../components/common/Loading'

export default function VerifyEmail() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token')

  const [status, setStatus] = useState('verifying') // 'verifying', 'success', 'error'
  const [message, setMessage] = useState('')

  useEffect(() => {
    const verify = async () => {
      if (!token) {
        setStatus('error')
        setMessage('Invalid verification link')
        return
      }

      try {
        const response = await authApi.verifyEmail(token)
        setStatus('success')
        setMessage(response.message || 'Email verified successfully!')
      } catch (err) {
        setStatus('error')
        setMessage(err.message || 'Verification failed')
      }
    }

    verify()
  }, [token])

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md text-center"
      >
        <div className="glass-card">
          {status === 'verifying' && (
            <>
              <Spinner size="lg" className="mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-2">Verifying Email</h2>
              <p className="text-gray-400">Please wait...</p>
            </>
          )}

          {status === 'success' && (
            <>
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-neon/20 mb-4">
                <CheckIcon className="w-8 h-8 text-neon" />
              </div>
              <h2 className="text-2xl font-bold mb-2 text-neon">Email Verified!</h2>
              <p className="text-gray-400 mb-6">{message}</p>
              <Button className="w-full" onClick={() => navigate('/auth/login')}>
                Continue to Login
              </Button>
            </>
          )}

          {status === 'error' && (
            <>
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-500/20 mb-4">
                <XIcon className="w-8 h-8 text-red-400" />
              </div>
              <h2 className="text-2xl font-bold mb-2 text-red-400">Verification Failed</h2>
              <p className="text-gray-400 mb-6">{message}</p>
              <Button className="w-full" onClick={() => navigate('/auth/login')}>
                Back to Login
              </Button>
            </>
          )}
        </div>
      </motion.div>
    </div>
  )
}
