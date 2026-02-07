const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const validateEmail = (value) => {
  if (!value?.trim()) return 'Email is required'
  if (!EMAIL_REGEX.test(value.trim())) return 'Please enter a valid email address'
  return null
}

export const validateRequired = (value, label = 'This field') => {
  if (value === null || value === undefined || (typeof value === 'string' && !value.trim()))
    return `${label} is required`
  return null
}

export const validateMinLength = (value, min, label = 'This field') => {
  const s = typeof value === 'string' ? value : String(value ?? '')
  if (s.length < min) return `${label} must be at least ${min} characters`
  return null
}
