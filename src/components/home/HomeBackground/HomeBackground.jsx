import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useRef, useEffect } from 'react'
import './HomeBackground.css'

export default function HomeBackground() {
  const containerRef = useRef(null)

  // pointer-based motion values for parallax
  const px = useMotionValue(0)
  const py = useMotionValue(0)

  const spx = useSpring(px, { damping: 22, stiffness: 160 })
  const spy = useSpring(py, { damping: 22, stiffness: 160 })

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    function onMove(e) {
      const rect = el.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const nx = (e.clientX - cx) / (rect.width / 2) // -1 .. 1
      const ny = (e.clientY - cy) / (rect.height / 2)
      px.set(nx)
      py.set(ny)
    }

    function onLeave() {
      px.set(0)
      py.set(0)
    }

    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    return () => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
    }
  }, [px, py])

  // transforms for each layer (different depth multipliers)
  const tx1 = useTransform(spx, (v) => v * 40)
  const ty1 = useTransform(spy, (v) => v * 24)

  const tx2 = useTransform(spx, (v) => v * -28)
  const ty2 = useTransform(spy, (v) => v * -18)

  const tx3 = useTransform(spx, (v) => v * 18)
  const ty3 = useTransform(spy, (v) => v * -12)

  const dotTx = useTransform(spx, (v) => v * 8)
  const dotTy = useTransform(spy, (v) => v * 6)

  return (
    <div className="home-bg" aria-hidden ref={containerRef}>
      <motion.div
        className="hb-orb hb-orb-1"
        style={{ x: tx1, y: ty1 }}
        animate={{ x: [0, 60, 0], y: [0, -20, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        className="hb-orb hb-orb-2"
        style={{ x: tx2, y: ty2 }}
        animate={{ x: [0, -40, 0], y: [0, 30, 0], scale: [1, 1.06, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        className="hb-orb hb-orb-3"
        style={{ x: tx3, y: ty3 }}
        animate={{ x: [0, 30, 0], y: [0, -30, 0], scale: [1, 1.12, 1] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        className="hb-grid"
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
      />

      {/* subtle floating dots */}
      {[...Array(20)].map((_, i) => (
        <motion.span
          key={i}
          className="hb-dot"
          style={{ left: `${(i * 37) % 100}%`, top: `${(i * 19) % 90}%`, x: dotTx, y: dotTy }}
          animate={{ opacity: [0.15, 0.9, 0.15], y: [0, -12 + (i % 5), 0] }}
          transition={{ duration: 6 + (i % 4), repeat: Infinity, delay: i * 0.12 }}
        />
      ))}
    </div>
  )
}
