// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useMemo } from 'react'
import { ScrollReveal } from '../../animations'
import SectionAnimatedBackground from '../SectionAnimatedBackground/SectionAnimatedBackground'
import { TECHNOLOGIES_MAP, TECHNOLOGY_CATEGORIES, getAllTechnologies } from '../../../utils/techIcons'
import './TechnologiesSection.css'

export default function TechnologiesSection() {
  const [filter, setFilter] = useState('all')

  const allTech = useMemo(() => getAllTechnologies(), [])

  const filtered = useMemo(() => {
    if (filter === 'all') return allTech
    return TECHNOLOGIES_MAP[filter] ?? []
  }, [filter, allTech])

  const containerVariants = {
    hidden: { opacity: 1 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.04, when: 'beforeChildren' },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { duration: 0.36, ease: [0.22, 1, 0.36, 1] } },
    exit: { opacity: 0, y: -8, transition: { duration: 0.22, ease: 'easeInOut' } },
  }

  return (
    <section id="technologies" className="section-pad bg-gray-50 dark:bg-gray-900 relative overflow-hidden">
      <SectionAnimatedBackground />
      <div className="container-content relative z-10">
        <ScrollReveal direction="up">
          <h2 className="section-title text-center text-gray-900 dark:text-white mb-4">Technologies we use</h2>
          <p className="text-center text-gray-600 dark:text-gray-400 mb-6 max-w-2xl mx-auto">
            Leveraging the latest technologies to build exceptional solutions.
          </p>
        </ScrollReveal>

        <div className="tech-filters mb-8 flex items-center justify-center gap-3 flex-wrap">
          <button
            className={`tech-filter ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
            aria-pressed={filter === 'all'}
          >
            All
          </button>
          {TECHNOLOGY_CATEGORIES.map((c) => (
            <button
              key={c.key}
              className={`tech-filter ${filter === c.key ? 'active' : ''}`}
              onClick={() => setFilter(c.key)}
              aria-pressed={filter === c.key}
            >
              {c.label}
            </button>
          ))}
        </div>

        <motion.div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4" variants={containerVariants} initial="hidden" animate="show">
          <AnimatePresence>
            {filtered.map((tech) => {
              const Icon = tech.Icon
              return (
                <motion.div
                  key={tech.name}
                  layout
                  variants={itemVariants}
                  initial="hidden"
                  animate="show"
                  exit="exit"
                  whileHover={{ scale: 1.06, y: -4 }}
                  className="flex flex-col items-center justify-center p-4 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md hover:border-brand-200 dark:hover:border-brand-700 transition-colors"
                >
                  <div className="w-12 h-12 flex items-center justify-center mb-2 [&_svg]:w-full [&_svg]:h-full" style={{ color: tech.color }}>
                    <Icon className="w-10 h-10" title={tech.name} />
                  </div>
                  <span className="text-sm font-medium text-gray-800 dark:text-gray-200 text-center leading-tight">{tech.name}</span>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
