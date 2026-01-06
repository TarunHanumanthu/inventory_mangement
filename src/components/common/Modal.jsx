import { motion, AnimatePresence } from 'framer-motion'
import { XIcon } from '../icons'

export default function Modal({ isOpen, onClose, children, title, size = 'md' }) {
  const sizeClasses = {
    sm: 'max-w-md',
    md: 'max-w-2xl',
    lg: 'max-w-4xl',
    xl: 'max-w-6xl',
    full: 'max-w-[95vw]',
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="modal-backdrop"
            onClick={onClose}
          />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 20 }}
              className={`glass-card w-full ${sizeClasses[size]} relative`}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              {title && (
                <div className="flex items-center justify-between border-b border-glass-border pb-4 mb-4">
                  <h2 className="text-xl font-bold">{title}</h2>
                  <button
                    onClick={onClose}
                    className="p-2 hover:bg-white/5 rounded-lg transition-colors"
                    aria-label="Close modal"
                  >
                    <XIcon className="w-5 h-5" />
                  </button>
                </div>
              )}

              {/* Content */}
              <div>{children}</div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}

export function ModalHeader({ children, className = '' }) {
  return <div className={`mb-4 ${className}`}>{children}</div>
}

export function ModalBody({ children, className = '' }) {
  return <div className={`mb-4 ${className}`}>{children}</div>
}

export function ModalFooter({ children, className = '' }) {
  return (
    <div className={`flex items-center justify-end space-x-3 pt-4 border-t border-glass-border ${className}`}>
      {children}
    </div>
  )
}
