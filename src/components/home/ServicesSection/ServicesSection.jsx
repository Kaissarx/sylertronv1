import { Card } from '../../common'
import { ScrollReveal } from '../../animations'
import SectionAnimatedBackground from '../SectionAnimatedBackground/SectionAnimatedBackground'
import { SERVICES } from '../../../utils/constants'

const icons = {
  'Web Development': 'M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9',
  'Front-End Development': 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
  'Back-End Development': 'M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01',
  'APIs & Integrations': 'M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z',
}

export default function ServicesSection() {
  return (
    <section id="services" className="section-pad bg-white dark:bg-gray-800 relative overflow-hidden">
      <SectionAnimatedBackground />
      <div className="container-content relative z-10">
        <ScrollReveal direction="up">
          <h2 className="section-title text-center text-gray-900 dark:text-white mb-4">Our services</h2>
          <p className="text-center text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
            Comprehensive web development solutions tailored to your needs.
          </p>
        </ScrollReveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((service, i) => (
            <ScrollReveal key={service.title} direction="up" delay={i * 0.1}>
              <Card title={service.title} hoverable className="h-full">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-brand-100 dark:bg-brand-900/30 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-brand-600 dark:text-brand-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={icons[service.title] || icons['Web Development']} />
                    </svg>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400">{service.description}</p>
                </div>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
