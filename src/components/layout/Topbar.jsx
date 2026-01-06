import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuthStore } from '../../store'
import { BellIcon, SearchIcon, MenuIcon, UserIcon, LogOutIcon, SettingsIcon } from '../icons'
import { getInitials } from '../../utils/helpers'

export default function Topbar() {
  const navigate = useNavigate()
  const { user, logout } = useAuthStore()
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)

  const handleLogout = async () => {
    await logout()
    navigate('/auth/login')
  }

  const notifications = [
    { id: 1, title: 'Low stock alert', message: 'Laptop Stand is running low', time: '5m ago' },
    { id: 2, title: 'New purchase order', message: 'PO-2024-004 created', time: '1h ago' },
    { id: 3, title: 'Stock received', message: 'PO-2024-001 received', time: '2h ago' },
  ]

  return (
    <header className="glass border-b border-glass-border sticky top-0 z-30">
      <div className="px-6 py-4 flex items-center justify-between">
        {/* Search */}
        <div className="flex-1 max-w-xl">
          <div className="relative">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="search"
              placeholder="Search products, warehouses, orders..."
              className="input pl-10"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-4">
          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 hover:bg-white/5 rounded-lg transition-colors"
              aria-label="Notifications"
            >
              <BellIcon className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </button>

            <AnimatePresence>
              {showNotifications && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShowNotifications(false)}
                  />
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute right-0 mt-2 w-80 glass-card z-50"
                  >
                    <div className="p-4 border-b border-glass-border">
                      <h3 className="font-semibold">Notifications</h3>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {notifications.map((notif) => (
                        <div
                          key={notif.id}
                          className="p-4 border-b border-glass-border/50 hover:bg-white/5 cursor-pointer"
                        >
                          <p className="font-medium text-sm">{notif.title}</p>
                          <p className="text-sm text-gray-400 mt-1">{notif.message}</p>
                          <p className="text-xs text-gray-500 mt-1">{notif.time}</p>
                        </div>
                      ))}
                    </div>
                    <div className="p-3 border-t border-glass-border text-center">
                      <button className="text-sm text-neon hover:underline">
                        View all notifications
                      </button>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          {/* User Menu */}
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center space-x-3 p-2 hover:bg-white/5 rounded-lg transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-neon to-neon2 flex items-center justify-center text-sm font-medium">
                {getInitials(user?.name || 'User')}
              </div>
              <div className="hidden md:block text-left">
                <p className="text-sm font-medium">{user?.name || 'User'}</p>
                <p className="text-xs text-gray-400">{user?.role || 'Role'}</p>
              </div>
            </button>

            <AnimatePresence>
              {showUserMenu && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShowUserMenu(false)}
                  />
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute right-0 mt-2 w-56 glass-card z-50"
                  >
                    <div className="p-4 border-b border-glass-border">
                      <p className="font-medium">{user?.name}</p>
                      <p className="text-sm text-gray-400">{user?.email}</p>
                    </div>
                    <div className="py-2">
                      <button
                        onClick={() => {
                          navigate('/settings/profile')
                          setShowUserMenu(false)
                        }}
                        className="w-full flex items-center space-x-3 px-4 py-2 hover:bg-white/5 transition-colors text-left"
                      >
                        <UserIcon className="w-4 h-4" />
                        <span className="text-sm">Profile</span>
                      </button>
                      <button
                        onClick={() => {
                          navigate('/settings')
                          setShowUserMenu(false)
                        }}
                        className="w-full flex items-center space-x-3 px-4 py-2 hover:bg-white/5 transition-colors text-left"
                      >
                        <SettingsIcon className="w-4 h-4" />
                        <span className="text-sm">Settings</span>
                      </button>
                    </div>
                    <div className="border-t border-glass-border py-2">
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center space-x-3 px-4 py-2 hover:bg-white/5 transition-colors text-left text-red-400"
                      >
                        <LogOutIcon className="w-4 h-4" />
                        <span className="text-sm">Logout</span>
                      </button>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  )
}
