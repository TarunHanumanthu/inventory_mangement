/**
 * Form validation utilities
 */

/**
 * Validate required field
 */
export const required = (value, message = 'This field is required') => {
  if (!value || (typeof value === 'string' && !value.trim())) {
    return message
  }
  return null
}

/**
 * Validate email format
 */
export const email = (value, message = 'Invalid email address') => {
  if (!value) return null
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(value) ? null : message
}

/**
 * Validate minimum length
 */
export const minLength = (min, message = null) => (value) => {
  if (!value) return null
  return value.length >= min ? null : message || `Minimum ${min} characters required`
}

/**
 * Validate maximum length
 */
export const maxLength = (max, message = null) => (value) => {
  if (!value) return null
  return value.length <= max ? null : message || `Maximum ${max} characters allowed`
}

/**
 * Validate number range
 */
export const numberRange = (min, max, message = null) => (value) => {
  if (!value && value !== 0) return null
  const num = Number(value)
  if (isNaN(num)) return 'Must be a number'
  if (num < min || num > max) {
    return message || `Must be between ${min} and ${max}`
  }
  return null
}

/**
 * Validate minimum number
 */
export const minNumber = (min, message = null) => (value) => {
  if (!value && value !== 0) return null
  const num = Number(value)
  if (isNaN(num)) return 'Must be a number'
  return num >= min ? null : message || `Must be at least ${min}`
}

/**
 * Validate pattern (regex)
 */
export const pattern = (regex, message = 'Invalid format') => (value) => {
  if (!value) return null
  return regex.test(value) ? null : message
}

/**
 * Validate phone number
 */
export const phone = (value, message = 'Invalid phone number') => {
  if (!value) return null
  const re = /^[\d\s\-\+\(\)]{10,}$/
  return re.test(value) ? null : message
}

/**
 * Validate URL
 */
export const url = (value, message = 'Invalid URL') => {
  if (!value) return null
  try {
    new URL(value)
    return null
  } catch {
    return message
  }
}

/**
 * Compose multiple validators
 */
export const compose = (...validators) => (value) => {
  for (const validator of validators) {
    const error = validator(value)
    if (error) return error
  }
  return null
}

/**
 * Validate entire form object
 */
export const validateForm = (values, rules) => {
  const errors = {}
  
  for (const [field, validators] of Object.entries(rules)) {
    const value = values[field]
    const validator = Array.isArray(validators) ? compose(...validators) : validators
    const error = validator(value)
    if (error) errors[field] = error
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}
