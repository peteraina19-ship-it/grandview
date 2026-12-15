import './LoadingScreen.css'
import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const STAGES = [
  { label: 'Acquiring location signals', sub: 'Detecting geographic references…', tag: 'SIGNAL' },
  { label: 'Triangulating references', sub: 'Connecting spatial reference points…', tag: 'MESH' },
  { label: 'Resolving coordinates', sub: '6.5244° N  ·  3.3792° E', tag: 'COORD' },
  { label: 'Generating digital address', sub: 'Establishing structured spatial identity…', tag: 'ADDR' },
  { label: 'Location resolved', sub: 'GV-NG-LAG-A7K2M9', tag: 'LOCK' },
  { label: 'Initializing Grandview', sub: 'Every place has potential.', tag: 'INIT' },
]

const NODES = [
  { cx: 66, cy: 92, ref: 'REF·A1' },
  { cx: 296, cy: 84, ref: 'REF·B2' },
  { cx: 72, cy: 272, ref: 'REF·C3' },
  { cx: 292, cy: 264, ref: 'REF·D4' },
]

const PARALLELS = [-68, -46, -24, -2, 20, 42, 64].map((dy) => {
  const half = Math.sqrt(92 * 92 - dy * dy)
  return { y: 180 + dy, x1: 180 - half, x2: 180 + half }
})

const MERIDIANS = [0.28, 0.56, 0.8, 1]

export default function LoadingScreen({ onComplete, duration = 4800 }) {
  const [exit, setExit] = useState(false)
  const [pct, setPct] = useState(0)
  const doneRef = useRef(false)
  const lastPctRef = useRef(-1)

  const stage = Math.min(STAGES.length - 1, Math.floor((pct / 100) * STAGES.length))
  const resolved = stage >= 4
  const showLines = stage >= 1
  const showTarget = stage >= 2
  const showBrand = stage >= 4

  useEffect(() => {
    const start = performance.now()
    let raf = 0

    const tick = (now) => {
      const elapsed = now - start
      const p = Math.min(100, (elapsed / duration) * 100)
      const ip = Math.floor(p)
      if (ip !== lastPctRef.current) {
        lastPctRef.current = ip
        setPct(p)
      }
      if (p < 100) {
        raf = requestAnimationFrame(tick)
      } else if (!doneRef.current) {
        doneRef.current = true
        setExit(true)
        setTimeout(() => onComplete?.(), 680)
      }
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [duration, onComplete])

  return (
    <AnimatePresence>
      {!exit && (
        <motion.div
          className="ls-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: 'blur(6px)' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="ls-grid" aria-hidden="true" />

          <div className="ls-hud tl" aria-hidden="true">
            <div>GV // GEO-RESOLVER</div>
            <div>SESSION 0xA7K2</div>
          </div>
          <div className="ls-hud tr" aria-hidden="true">
            <div>6.5244° N</div>
            <div>3.3792° E</div>
          </div>
          <div className="ls-hud bl" aria-hidden="true">WGS84 · SPATIAL LOCK</div>
          <div className="ls-hud br" aria-hidden="true">ENGINE v2.6 · LIVE</div>

          <div className="ls-main">
            <div className="ls-visual">
              <svg className="ls-svg" viewBox="0 0 360 360" aria-hidden="true">
                <defs>
                  <radialGradient id="ls-glow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#00ff9a" stopOpacity="0.28" />
                    <stop offset="55%" stopColor="#00e887" stopOpacity="0.07" />
                    <stop offset="100%" stopColor="#00e887" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="ls-scan" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00ff9a" stopOpacity="0" />
                    <stop offset="50%" stopColor="#00ff9a" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#00ff9a" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="ls-link" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#00e887" stopOpacity="0.15" />
                    <stop offset="100%" stopColor="#00ff9a" stopOpacity="0.75" />
                  </linearGradient>
                  <clipPath id="ls-globe-clip">
                    <circle cx="180" cy="180" r="92" />
                  </clipPath>
                </defs>

                <circle cx="180" cy="180" r="172" fill="url(#ls-glow)" />

                <g transform="translate(180 180)">
                  <g className="ls-spin">
                    <circle r="160" fill="none" stroke="rgba(0,232,135,0.16)" strokeWidth="1" strokeDasharray="2 9" />
                    <path d="M 0 -160 A 160 160 0 0 1 113 -113" fill="none" stroke="rgba(0,232,135,0.35)" strokeWidth="1.2" strokeLinecap="round" />
                  </g>
                  <g className="ls-spin-rev">
                    <circle r="144" fill="none" stroke="rgba(0,232,135,0.22)" strokeWidth="1" strokeDasharray="64 30 14 30" strokeLinecap="round" />
                    <circle cx="0" cy="-144" r="3" fill="#00ff9a" opacity="0.9" />
                  </g>
                  <g stroke="rgba(0,232,135,0.3)" strokeWidth="1">
                    <line x1="0" y1="-154" x2="0" y2="-106" />
                    <line x1="0" y1="106" x2="0" y2="154" />
                    <line x1="-154" y1="0" x2="-106" y2="0" />
                    <line x1="106" y1="0" x2="154" y2="0" />
                  </g>
                </g>

                <g>
                  <circle cx="180" cy="180" r="92" fill="rgba(0,232,135,0.03)" stroke="rgba(0,232,135,0.45)" strokeWidth="1.1" />
                  <g clipPath="url(#ls-globe-clip)">
                    {PARALLELS.map((p, i) => (
                      <line key={i} x1={p.x1} x2={p.x2} y1={p.y} y2={p.y} stroke="rgba(0,232,135,0.14)" strokeWidth="0.8" />
                    ))}
                    {MERIDIANS.map((k, i) => (
                      <ellipse key={i} cx="180" cy="180" rx={92 * k} ry="92" fill="none" stroke="rgba(0,232,135,0.12)" strokeWidth="0.8" />
                    ))}
                    <line x1="88" x2="272" y1="180" y2="180" stroke="rgba(0,232,135,0.35)" strokeWidth="1" />
                    <rect className="ls-scanband" x="82" y="84" width="196" height="16" fill="url(#ls-scan)" />
                  </g>
                </g>

                {showLines && NODES.map((n, i) => (
                  <motion.line
                    key={n.ref}
                    x1={n.cx}
                    y1={n.cy}
                    x2="180"
                    y2="180"
                    pathLength={1}
                    stroke="url(#ls-link)"
                    strokeWidth="1"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.75 }}
                    transition={{ duration: 0.55, delay: i * 0.08, ease: 'easeOut' }}
                  />
                ))}

                {NODES.map((n) => (
                  <g key={n.ref}>
                    {showLines && (
                      <circle cx={n.cx} cy={n.cy} r="8" fill="none" stroke="rgba(0,232,135,0.3)" strokeWidth="0.8" className="ls-node-ring" />
                    )}
                    <circle cx={n.cx} cy={n.cy} r="3" fill="#00ff9a" />
                    <text x={n.cx} y={n.cy - 13} textAnchor="middle" className="ls-node-label">{n.ref}</text>
                  </g>
                ))}

                {showTarget && (
                  <g transform="translate(180 180)">
                    <motion.g
                      initial={{ opacity: 0, scale: 0.55 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <circle r="34" fill="none" stroke="rgba(0,232,135,0.28)" strokeWidth="1" strokeDasharray="2 5" />
                      <circle r="21" fill="none" stroke="rgba(0,232,135,0.55)" strokeWidth="1" className="ls-ring-pulse" />
                      <circle r="11" fill="rgba(0,232,135,0.08)" stroke="rgba(0,255,154,0.85)" strokeWidth="1.2" />
                      <circle r="4.5" fill="#00ff9a" className="ls-core" />
                      <g stroke="#00ff9a" strokeWidth="1" opacity="0.75">
                        <line x1="-15" y1="0" x2="-7" y2="0" />
                        <line x1="7" y1="0" x2="15" y2="0" />
                        <line x1="0" y1="-15" x2="0" y2="-7" />
                        <line x1="0" y1="7" x2="0" y2="15" />
                      </g>
                    </motion.g>
                  </g>
                )}
              </svg>

              <div className="ls-radar-wrap" aria-hidden="true">
                <div className="ls-radar" />
              </div>
            </div>

            <div className="ls-card">
              <div className="ls-card-top">
                <span className="ls-kicker">
                  <span className="ls-live-dot" />
                  {resolved ? 'Location resolved' : 'Resolving location'}
                </span>
                <span className="ls-pct">{Math.round(pct)}%</span>
              </div>

              <div className="ls-stage-wrap">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={stage}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="ls-stage-label">{STAGES[stage].label}</div>
                    {stage === 4 ? (
                      <div className="ls-code">{STAGES[4].sub}</div>
                    ) : (
                      <div className="ls-stage-sub">{STAGES[stage].sub}</div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="ls-readout">
                <div><span>LAT</span><strong>6.5244° N</strong></div>
                <div><span>LNG</span><strong>3.3792° E</strong></div>
                <div><span>PRECISION</span><strong>±0.8 m</strong></div>
              </div>

              <div className="ls-progress">
                <div className="ls-progress-fill" style={{ width: `${pct}%` }} />
              </div>

              <div className="ls-ticks">
                {STAGES.map((s, i) => (
                  <span
                    key={s.tag}
                    className={`ls-tick ${stage > i ? 'is-done' : ''} ${stage === i ? 'is-current' : ''}`}
                  >
                    {s.tag}
                  </span>
                ))}
              </div>
            </div>

            {showBrand && (
              <motion.div
                className="ls-brand"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <img
                  className="ls-brand-logo"
                  src="/logo.png"
                  alt=""
                  onError={(e) => { e.currentTarget.style.display = 'none' }}
                />
                <div>
                  <div className="ls-brand-name">GRANDVIEW</div>
                  <div className="ls-brand-sub">Computational Geography Company Ltd</div>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}