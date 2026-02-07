import { useState } from 'react'
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion'

export default function Input({
  type = 'text',
  label,
  name,
  value,
  onChange,
  onBlur,
  error,
  placeholder = '',
  required = false,
  className = '',
  ...props
}) {
  const [focused, setFocused] = useState(false)
  const hasValue = value != null && String(value).length > 0
  const El = type === 'textarea' ? 'textarea' : 'input'

  const borderClass = error
    ? 'border-red-500 focus:border-red-500 dark:border-red-400'
    : focused
    ? 'border-brand-500 shadow-[0_0_0_3px_rgba(59,130,246,0.2)] dark:shadow-[0_0_0_3px_rgba(96,165,250,0.2)]'
    : 'border-gray-300 dark:border-gray-600'

  return (
    <div className={className}>
      <div className="relative">
        <El
          type={type === 'textarea' ? undefined : type}
          name={name}
          value={value ?? ''}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => {
            setFocused(false)
            onBlur?.()
          }}
          placeholder={focused ? placeholder : ''}
          required={required}
          className={`
            w-full px-4 py-3 rounded-lg border-2 bg-white dark:bg-gray-800
            text-gray-900 dark:text-gray-100 transition-all duration-200
            focus:outline-none ${borderClass}
            ${type === 'textarea' ? 'min-h-[120px] resize-y' : ''}
          `}
          {...props}
        />
        {label && (
          <label
            className={`
              absolute left-4 transition-all duration-200 pointer-events-none
              ${focused || hasValue ? 'top-0 -translate-y-1/2 text-xs bg-white dark:bg-gray-800 px-2' : 'top-1/2 -translate-y-1/2 text-base'}
              ${error ? 'text-red-500' : focused ? 'text-brand-600 dark:text-brand-400' : 'text-gray-500 dark:text-gray-400'}
            `}
          >
            {label}
            {required && <span className="text-red-500 ml-0.5">*</span>}
          </label>
        )}
      </div>
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-1 text-sm text-red-500 dark:text-red-400"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}
