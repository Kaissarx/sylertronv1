// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'

export default function Card({ title, children, hoverable = false, className = '' }) {
  return (
    <motion.div
      whileHover={hoverable ? { y: -4, boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' } : {}}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={`
        rounded-xl border border-gray-200 dark:border-gray-700
        bg-white dark:bg-gray-800 p-6
        transition-all duration-lg ease-in-out
        ${hoverable ? 'cursor-pointer' : ''}
        ${className}
      `}
    >
      {title && (
        <motion.h3 
          className="text-lg font-semibold text-gray-900 dark:text-white mb-3"
          initial={{ opacity: 0.9 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
        >
          {title}
        </motion.h3>
      )}
      {children}
    </motion.div>
  )
}
