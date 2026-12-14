import { useScroll, useSpring, motion } from 'framer-motion'
import GridCanvas from './components/GridCanvas'
import Header from './components/Header'
import Hero from './components/Hero'
import HowItWorks from './components/HowItWorks'
import ValueDemo from './components/ValueDemo'
import Applications from './components/Applications'
import PilotCTA from './components/PilotCTA'
import Footer from './components/Footer'

export default function App() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 })

  return (
    <>
      <GridCanvas />
      <motion.div className="scroll-progress" style={{ scaleX }} />
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <ValueDemo />
        <Applications />
        <PilotCTA />
      </main>
      <Footer />
    </>
  )
}
