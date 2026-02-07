import { Link } from 'react-router-dom'
import { PageTransition, ScrollReveal } from '../../components/animations'
import SectionAnimatedBackground from '../../components/home/SectionAnimatedBackground/SectionAnimatedBackground'

const sections = [
  { title: 'Company story', content: 'Sylertron was founded to bridge the gap between innovative technology and real-world business needs. We have grown into a full-service web development company, helping clients achieve their digital transformation goals.' },
  { title: 'Background', content: 'With over a decade of combined experience, our team has adapted to changing technologies and refined our approach to deliver solutions that stand the test of time. Our expertise spans the entire web development stack.' },
  { title: 'Mission', content: 'Our mission is to empower businesses through technology. We believe every company deserves access to world-class web solutions that drive growth and innovation. We deliver exceptional quality and maintain transparent communication.' },
  { title: 'Values', content: 'We are guided by Innovation, Quality, Integrity, Collaboration, and Growth. We constantly explore new technologies, never compromise on excellence, and work closely with clients as true partners.' },
  { title: 'Future vision', content: 'We are investing in emerging technologies like AI and progressive web applications so our clients stay at the forefront. We aim to expand our services while maintaining the personalized attention our clients expect.' },
]

export default function About() {
  return (
    <PageTransition>
      <div className=" bg-gradient-to-br from-brand-50 to-white dark:from-gray-900 dark:to-gray-800 relative overflow-hidden">
        <SectionAnimatedBackground />
        <div className="container-content section-pad relative z-10">
          <ScrollReveal direction="up">
            <h1 className="page-title text-gray-900 dark:text-white mb-4">About Sylertron</h1>
            <p className="text-lg text-gray-600 dark:text-gray-400">Building the future, one line of code at a time.</p>
          </ScrollReveal>
        </div>
      </div>
      <div className="container-content section-pad">
        <div className="max-w-3xl space-y-14">
          {sections.map((s, i) => (
            <ScrollReveal key={s.title} direction="up" delay={i * 0.08}>
              <div>
                <h2 className="section-title text-gray-900 dark:text-white mb-4">{s.title}</h2>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{s.content}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
        <ScrollReveal direction="up" delay={0.4}>
          <div className="mt-16 text-center">
            <Link
              to="/contact"
              className="inline-block px-8 py-3 bg-brand-600 text-white font-semibold rounded-lg hover:bg-brand-700 transition-colors"
            >
              Get in touch
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </PageTransition>
  )
}
