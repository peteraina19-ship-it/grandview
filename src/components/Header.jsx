import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { href: '#how', label: 'What we do' },
  { href: '#value', label: 'See the value' },
  { href: '#applications', label: 'Applications' }
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', on, { passive: true })
    on()
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <motion.header
      className={`header ${scrolled ? 'is-scrolled' : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <a
        href="#"
        className="logo"
        onClick={() => setOpen(false)}
        aria-label="Grandview Computational Geography Company Ltd"
      >
        <div className="logo-mark">
          <img src="/logo.png" alt="" />
        </div>
        <div className="logo-text">
          <div className="logo-name">GRANDVIEW</div>
          <div className="logo-sub">
            COMPUTATIONAL GEOGRAPHY<br />COMPANY LTD
          </div>
        </div>
      </a>

      <nav className="desktop-nav">
        {links.map(l => (
          <a key={l.href} href={l.href}>{l.label}</a>
        ))}
        <a href="#pilot" className="btn btn-primary">Explore a pilot ↗</a>
      </nav>

      <button
        className={`menu-toggle ${open ? 'open' : ''}`}
        onClick={() => setOpen(o => !o)}
        aria-label="Toggle menu"
        aria-expanded={open}
      >
        <span /><span /><span />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-nav"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
          >
            {links.map(l => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            ))}
            <a href="#pilot" className="btn btn-primary" onClick={() => setOpen(false)}>
              Explore a pilot ↗
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}