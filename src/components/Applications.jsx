import { motion } from 'framer-motion'
import Reveal from './Reveal'

const cards = [
  { icon: '↗', title: 'Logistics & delivery', body: 'Reach the actual handover point—not just the nearest street or building. Reduce ambiguity across markets, compounds and multi-unit sites.' },
  { icon: '◈', title: 'Insurance & risk', body: 'Differentiate physical premises and link authorized verification evidence to a more useful location record.' },
  { icon: '▦', title: 'Business inclusion', body: 'Help informal enterprises become visible and reachable, opening pathways to customers, financial services and shared infrastructure.' }
]

export default function Applications() {
  return (
    <section className="section" id="applications">
      <Reveal>
        <div className="section-label">Where value is created</div>
        <h2 className="section-title">Built for practical outcomes.</h2>
        <p className="section-sub">Start with one clearly defined problem. Demonstrate the value. Expand through measurable results.</p>
      </Reveal>

      <div className="value-grid">
        {cards.map((c, i) => (
          <motion.div
            key={c.title}
            className="value-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4 }}
          >
            <motion.div
              className="value-icon"
              whileHover={{ rotate: 8, scale: 1.12 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              {c.icon}
            </motion.div>
            <h3>{c.title}</h3>
            <p>{c.body}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
