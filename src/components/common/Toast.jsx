import { motion, AnimatePresence } from 'framer-motion'
import { useEffect } from 'react'
import { CheckIcon, XIcon, AlertIcon, InfoIcon } from '../icons'

export default function Toast({ message, type = 'info', isVisible, onClose, duration = 3000 }) {
  useEffect(() => {
    if (isVisible && duration) {
      const timer = setTimeout(onClose, duration)
      return () => clearTimeout(timer)
    }
  }, [isVisible, duration, onClose])

  const icons = {
    success: <CheckIcon className="w-5 h-5 text-green-400" />,
    error: <XIcon className="w-5 h-5 text-red-400" />,
    warning: <AlertIcon className="w-5 h-5 text-yellow-400" />,
    info: <InfoIcon className="w-5 h-5 text-blue-400" />,
  }

  const colors = {
    success: 'border-green-500/30 bg-green-500/10',
    error: 'border-red-500/30 bg-red-500/10',
    warning: 'border-yellow-500/30 bg-yellow-500/10',
    info: 'border-blue-500/30 bg-blue-500/10',
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -50, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          exit={{ opacity: 0, y: -50, x: '-50%' }}
          className={`fixed top-4 left-1/2 z-50 flex items-center space-x-3 glass border ${colors[type]} rounded-lg px-6 py-4 shadow-lg min-w-[300px]`}
        >
          {icons[type]}
          <p className="flex-1 text-sm font-medium">{message}</p>
          <button
            onClick={onClose}
            className="p-1 hover:bg-white/10 rounded transition-colors"
          >
            <XIcon className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
