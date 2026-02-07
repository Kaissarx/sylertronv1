import { useRef, useState, useEffect } from 'react'
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'

const directions = {
  up: { y: 20, opacity: 0, scale: 0.985 },
  down: { y: -20, opacity: 0, scale: 0.985 },
  left: { x: 20, opacity: 0, scale: 0.985 },
  right: { x: -20, opacity: 0, scale: 0.985 },
}

export default function ScrollReveal({ children, direction = 'up', delay = 0 }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true)
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const prefersReduced = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const from = directions[direction]
  const to = { x: 0, y: 0, opacity: 1, scale: 1 }

  if (prefersReduced) {
    // disable motion for users who prefer reduced motion
    return <div ref={ref}>{children}</div>
  }

  return (
    <motion.div
      ref={ref}
      initial={from}
      animate={visible ? to : from}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
