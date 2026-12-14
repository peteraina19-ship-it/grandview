import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Reveal from './Reveal'
import { scenarios } from '../data/scenarios'

export default function ValueDemo() {
  const [selected, setSelected] = useState('delivery')
  const [revealed, setRevealed] = useState('delivery')
  const [scanning, setScanning] = useState(false)
  const timer = useRef(null)

  const trigger = (key) => {
    setSelected(key)
    setScanning(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      setRevealed(key)
      setScanning(false)
    }, 520)
  }

  useEffect(() => () => clearTimeout(timer.current), [])

  const data = scenarios[revealed]

  return (
    <section className="section" id="value">
      <Reveal>
        <div className="section-label">See the value</div>
        <h2 className="section-title">One geography. Different needs.</h2>
        <p className="section-sub">
          Select a scenario to see how granular location information can improve a real-world
          workflow. This is a simulated demonstration—not a live lookup or verification service.
        </p>
      </Reveal>

      <Reveal delay={0.12}>
        <div className="demo" id="demo">
          <div className="demo-left">
            <div className="demo-title">Choose an application</div>
            <p className="demo-desc">Select a scenario to explore how location resolution works in practice.</p>

            <div className="scenario-list" role="radiogroup" aria-label="Scenarios">
              {Object.entries(scenarios).map(([key, s]) => {
                const active = selected === key
                return (
                  <button
                    key={key}
                    role="radio"
                    aria-checked={active}
                    className={`scenario-option ${active ? 'is-active' : ''}`}
                    onClick={() => trigger(key)}
                  >
                    <span className="scenario-radio" aria-hidden="true" />
                    <span className="scenario-text">{s.shortLabel}</span>
                    {active && (
                      <motion.span
                        layoutId="scenario-active"
                        className="scenario-pill"
                        transition={{ type: 'spring', stiffness: 350, damping: 32 }}
                      />
                    )}
                  </button>
                )
              })}
            </div>

            <button
              className="btn btn-primary demo-btn"
              onClick={() => trigger(selected)}
              disabled={scanning}
            >
              {scanning ? <><span className="spinner" /> Resolving…</> : 'Simulate resolution →'}
            </button>

            <p className="demo-note">
              Sample scenarios contain fictional data. No location information is transmitted
              or stored by this page.
            </p>
          </div>

          <div className="demo-right">
            {scanning && <div className="scan-overlay" aria-hidden="true" />}

            <div className="result-header">
              <span>
                SIMULATED ·{' '}
                <AnimatePresence mode="wait">
                  <motion.span
                    key={data.label}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2 }}
                  >
                    {data.label}
                  </motion.span>
                </AnimatePresence>
              </span>
              <span className={`result-status ${scanning ? 'is-scanning' : ''}`}>
                {scanning ? 'RESOLVING' : 'READY'}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={revealed}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="result-code">{data.code}</div>
                <div className="result-place">{data.place}</div>

                <div className="result-grid">
                  <div className="result-item"><span>PLACE TYPE</span><strong>{data.type}</strong></div>
                  <div className="result-item"><span>SPATIAL REFERENCE</span><strong>{data.ref}</strong></div>
                  <div className="result-item"><span>USEFUL OUTCOME</span><strong>{data.outcome}</strong></div>
                  <div className="result-item"><span>NEXT WORKFLOW</span><strong>{data.next}</strong></div>
                </div>
              </motion.div>
            </AnimatePresence>

            <p className="result-note">
              Example output demonstrates the concept only. It is not a real GALOCO code,
              verification, ownership record or government approval.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
