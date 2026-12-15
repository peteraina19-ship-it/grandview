import { useState } from 'react'
import { useScroll, useSpring, motion } from 'framer-motion'
import GridCanvas from './components/GridCanvas'
import Header from './components/Header'
import Hero from './components/Hero'
import HowItWorks from './components/HowItWorks'
import ValueDemo from './components/ValueDemo'
import Applications from './components/Applications'
import PilotCTA from './components/PilotCTA'
import Footer from './components/Footer'
import LoadingScreen from './components/LoadingScreen'

export default function App() {
  const [ready, setReady] = useState(() => {
    // Skip loader if already shown this session
    return sessionStorage.getItem('gv-loaded') === '1'
  })

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.3,
  })

  const handleComplete = () => {
    sessionStorage.setItem('gv-loaded', '1')
    setReady(true)
  }

  if (!ready) {
    return <LoadingScreen onComplete={handleComplete} />
  }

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