import { PageTransition } from '../../components/animations'
import { HeroSection, ServicesSection, TechnologiesSection, VisionSection } from '../../components/home'
import HomeBackground from '../../components/home/HomeBackground/HomeBackground'
import './Home.css'

export default function Home() {
  return (
    <PageTransition>
      <HomeBackground />
      <HeroSection />
      <ServicesSection />
      <TechnologiesSection />
      <VisionSection />
    </PageTransition>
  )
}
