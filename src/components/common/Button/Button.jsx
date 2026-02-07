// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import './Button.css'

const variants = {
  primary: 'bg-brand-600 text-white hover:bg-brand-700 focus:ring-brand-500 dark:bg-brand-500 dark:hover:bg-brand-600',
  secondary: 'bg-gray-600 text-white hover:bg-gray-700 focus:ring-gray-500 dark:bg-gray-500 dark:hover:bg-gray-600',
  outline: 'border-2 border-brand-600 text-brand-600 hover:bg-brand-50 focus:ring-brand-500 dark:border-brand-400 dark:text-brand-400 dark:hover:bg-brand-900/20',
}

const sizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-base',
  lg: 'px-6 py-3 text-lg',
}

export default function Button({
  variant = 'primary',
  size = 'md',
  children,
  onClick,
  type = 'button',
  disabled = false,
  loading = false,
  className = '',
  ...props
}) {
  // Ensure explicit color/background classes provided via `className` override variant defaults
  const priorityClassName = className
    .split(/\s+/)
    .map((tok) => {
      if (!tok) return tok
      if (tok.startsWith('!')) return tok
      return /^(?:text-|bg-|border-)/.test(tok) ? `!${tok}` : tok
    })
    .join(' ')

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      whileHover={!disabled && !loading ? { scale: 1.02, y: -2 } : {}}
      whileTap={!disabled && !loading ? { scale: 0.98, y: 0 } : {}}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className={`
        inline-flex items-center justify-center gap-2 font-semibold rounded-lg
        focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-gray-900
        transition-all duration-md ease-in-out
        ${variants[variant]} ${sizes[size]}
        ${disabled || loading ? 'opacity-60 cursor-not-allowed' : ''}
        ${priorityClassName}
      `.trim().replace(/\s+/g, ' ')}
      {...props}
    >
      {loading && (
        <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      )}
      <span className="relative z-10 btn">{children}</span>
    </motion.button>
  )
}
