import { useNavigate } from 'react-router-dom'
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import { PageTransition } from '../../components/animations'
import SectionAnimatedBackground from '../../components/home/SectionAnimatedBackground/SectionAnimatedBackground'
import { Button } from '../../components/common'

export default function NotFound() {
  const navigate = useNavigate()

  return (
    <PageTransition>
      <div className="min-h-[80vh] flex items-center justify-center py-12 bg-gradient-to-br from-brand-50 to-white dark:from-gray-900 dark:to-gray-800 relative overflow-hidden">
        <SectionAnimatedBackground />
        <div className="container-content text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
          >
            <h1 className="text-8xl sm:text-9xl font-bold text-brand-600 dark:text-brand-400 mb-4">404</h1>
            <h2 className="section-title text-gray-900 dark:text-white mb-4">Page not found</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto">
              The page you are looking for does not exist or has been moved.
            </p>
            <Button size="lg" onClick={() => navigate('/')}>
              Go to home
            </Button>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  )
}
