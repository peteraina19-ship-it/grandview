import { motion } from 'framer-motion'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } }
}
const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] } }
}

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-glow" aria-hidden="true" />
      <motion.div variants={container} initial="hidden" animate="show" className="hero-inner">
        <motion.div variants={item} className="eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          <span className="eyebrow-text">
            Computational geography • Built for Africa
          </span>
        </motion.div>
        <motion.h1 variants={item}>
          Every place has potential.<br />
          <span className="gradient-text">Make it visible.</span>
        </motion.h1>
        <motion.p variants={item} className="lead">
          We turn physical locations—even places without conventional addresses—into
          discoverable, verifiable and useful connections for people, businesses and institutions.
        </motion.p>
        <motion.div variants={item} className="hero-actions">
          <a href="#demo" className="btn btn-primary">Explore the demonstration ↗</a>
          <a href="#how" className="btn btn-ghost">How it works</a>
        </motion.div>
      </motion.div>

      <motion.a
        href="#how"
        className="scroll-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        aria-label="Scroll to content"
      >
        <span />
      </motion.a>
    </section>
  )
}