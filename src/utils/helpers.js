/**
 * Format a number as currency
 * @param {number} amount - The amount to format
 * @param {string} currency - Currency code (default: USD)
 * @returns {string} Formatted currency string
 */
export const formatCurrency = (amount, currency = 'USD') => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
  }).format(amount || 0)
}

/**
 * Format a date to a readable string
 * @param {Date|string} date - Date to format
 * @param {string} format - Format type: 'short', 'long', 'time', 'datetime'
 * @returns {string} Formatted date string
 */
export const formatDate = (date, format = 'short') => {
  if (!date) return '-'
  
  const d = new Date(date)
  
  const options = {
    short: { year: 'numeric', month: 'short', day: 'numeric' },
    long: { year: 'numeric', month: 'long', day: 'numeric' },
    time: { hour: '2-digit', minute: '2-digit' },
    datetime: { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    },
  }
  
  return new Intl.DateTimeFormat('en-US', options[format]).format(d)
}

/**
 * Format a number with thousand separators
 * @param {number} num - Number to format
 * @returns {string} Formatted number string
 */
export const formatNumber = (num) => {
  return new Intl.NumberFormat('en-US').format(num || 0)
}

/**
 * Calculate percentage
 * @param {number} value - Current value
 * @param {number} total - Total value
 * @returns {number} Percentage
 */
export const calculatePercentage = (value, total) => {
  if (!total || total === 0) return 0
  return Math.round((value / total) * 100)
}

/**
 * Truncate text with ellipsis
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length
 * @returns {string} Truncated text
 */
export const truncateText = (text, maxLength = 50) => {
  if (!text || text.length <= maxLength) return text
  return text.substring(0, maxLength) + '...'
}

/**
 * Generate a random ID
 * @returns {string} Random ID
 */
export const generateId = () => {
  return Math.random().toString(36).substring(2) + Date.now().toString(36)
}

/**
 * Debounce function
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in ms
 * @returns {Function} Debounced function
 */
export const debounce = (func, wait = 300) => {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

/**
 * Get status color
 * @param {string} status - Status string
 * @returns {string} Tailwind color class
 */
export const getStatusColor = (status) => {
  const statusMap = {
    active: 'text-green-400',
    inactive: 'text-gray-400',
    pending: 'text-yellow-400',
    completed: 'text-green-400',
    cancelled: 'text-red-400',
    draft: 'text-gray-400',
    approved: 'text-green-400',
    rejected: 'text-red-400',
    'in-progress': 'text-blue-400',
    received: 'text-green-400',
    partial: 'text-yellow-400',
  }
  return statusMap[status?.toLowerCase()] || 'text-gray-400'
}

/**
 * Get status badge class
 * @param {string} status - Status string
 * @returns {string} Badge class
 */
export const getStatusBadge = (status) => {
  const statusMap = {
    active: 'badge-success',
    inactive: 'badge-danger',
    pending: 'badge-warning',
    completed: 'badge-success',
    cancelled: 'badge-danger',
    draft: 'badge-info',
    approved: 'badge-success',
    rejected: 'badge-danger',
    'in-progress': 'badge-info',
    received: 'badge-success',
    partial: 'badge-warning',
    low: 'badge-danger',
    medium: 'badge-warning',
    high: 'badge-info',
  }
  return statusMap[status?.toLowerCase()] || 'badge-info'
}

/**
 * Calculate stock status
 * @param {number} current - Current stock
 * @param {number} min - Minimum stock level
 * @returns {string} Status: 'critical', 'low', 'normal'
 */
export const getStockStatus = (current, min = 10) => {
  if (current === 0) return 'critical'
  if (current <= min) return 'low'
  return 'normal'
}

/**
 * Sort array of objects by key
 * @param {Array} array - Array to sort
 * @param {string} key - Key to sort by
 * @param {string} order - 'asc' or 'desc'
 * @returns {Array} Sorted array
 */
export const sortBy = (array, key, order = 'asc') => {
  return [...array].sort((a, b) => {
    const aVal = a[key]
    const bVal = b[key]
    
    if (order === 'asc') {
      return aVal > bVal ? 1 : -1
    }
    return aVal < bVal ? 1 : -1
  })
}

/**
 * Filter array by search query
 * @param {Array} array - Array to filter
 * @param {string} query - Search query
 * @param {Array} keys - Keys to search in
 * @returns {Array} Filtered array
 */
export const filterByQuery = (array, query, keys = []) => {
  if (!query) return array
  
  const lowerQuery = query.toLowerCase()
  
  return array.filter(item => {
    return keys.some(key => {
      const value = item[key]
      return value && value.toString().toLowerCase().includes(lowerQuery)
    })
  })
}

/**
 * Download file from data
 * @param {string} data - File data
 * @param {string} filename - Filename
 * @param {string} type - MIME type
 */
export const downloadFile = (data, filename, type = 'text/plain') => {
  const blob = new Blob([data], { type })
  const url = window.URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  window.URL.revokeObjectURL(url)
}

/**
 * Copy text to clipboard
 * @param {string} text - Text to copy
 * @returns {Promise<boolean>} Success status
 */
export const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch (err) {
    console.error('Failed to copy:', err)
    return false
  }
}

/**
 * Validate email
 * @param {string} email - Email to validate
 * @returns {boolean} Valid status
 */
export const isValidEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

/**
 * Validate phone number
 * @param {string} phone - Phone to validate
 * @returns {boolean} Valid status
 */
export const isValidPhone = (phone) => {
  const re = /^[\d\s\-\+\(\)]+$/
  return phone && phone.length >= 10 && re.test(phone)
}

/**
 * Generate color from string (for avatars)
 * @param {string} str - String to generate color from
 * @returns {string} Hex color
 */
export const stringToColor = (str) => {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash)
  }
  const color = Math.floor(Math.abs((Math.sin(hash) * 16777215) % 1) * 16777215)
  return '#' + color.toString(16).padStart(6, '0')
}

/**
 * Get initials from name
 * @param {string} name - Full name
 * @returns {string} Initials
 */
export const getInitials = (name) => {
  if (!name) return '??'
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .substring(0, 2)
}
