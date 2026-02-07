import { useNavigate } from 'react-router-dom'
import { Button } from '../../common'
import { ScrollReveal } from '../../animations'
import SectionAnimatedBackground from '../SectionAnimatedBackground/SectionAnimatedBackground'
import './VisionSection.css'

export default function VisionSection() {
  const navigate = useNavigate()

  return (
    <section id="vision" className="section-pad  flex items-center justify-center bg-gradient-to-br from-brand-50 to-white dark:from-gray-900 dark:to-gray-800 relative overflow-hidden vision">
      <SectionAnimatedBackground />
      <div className="container-content relative z-10 text-center content">
        <ScrollReveal direction="up">
          <h2 className="section-title text-gray-900 dark:text-white mb-4">Our vision</h2>
        </ScrollReveal>
        <ScrollReveal direction="up" delay={0.1}>
          <p className="text-lg sm:text-xl text-gray-800 dark:text-white/90 max-w-3xl mx-auto mb-4 leading-relaxed">
            At Sylertron, we envision a future where technology seamlessly integrates with human creativity to solve complex challenges and create meaningful experiences.
          </p>
        </ScrollReveal>
        <ScrollReveal direction="up" delay={0.2}>
          <p className="text-base sm:text-lg text-gray-700 dark:text-white/80 max-w-2xl mx-auto mb-10">
            We are committed to pushing the boundaries of web development and delivering innovative solutions that empower businesses in the digital age.
          </p>
        </ScrollReveal>
        <ScrollReveal direction="up" delay={0.3}>
          <Button
            size="lg"
            onClick={() => navigate('/about')}
            className="!bg-brand-600 !text-white hover:!bg-brand-700 dark:!bg-brand-500 dark:hover:!bg-brand-600 shadow-lg"
          >
            Learn more about us
          </Button>
        </ScrollReveal>
      </div>
    </section>
  )
}
