import { useEffect, useRef } from 'react'

export default function GridCanvas() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let width = 0
    let height = 0
    let raf = 0
    let points = []
    let particles = []
    const tile = 44
    const mouse = { x: -1000, y: -1000, radius: 210, active: false }
    let scanAngle = 0

    const setup = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = Math.max(1, Math.round(rect.width))
      height = Math.max(1, Math.round(rect.height))

      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      points = []
      const cols = Math.ceil(width / tile) + 1
      const rows = Math.ceil(height / tile) + 1
      const cx = width / 2
      const cy = height / 2

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const px = x * tile
          const py = y * tile
          points.push({ x: px, y: py, angle: Math.atan2(py - cy, px - cx) })
        }
      }

      particles = []
      const count = Math.min(34, Math.floor((width * height) / 52000))
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.18,
          vy: (Math.random() - 0.5) * 0.18,
          r: Math.random() * 1.4 + 0.4,
          phase: Math.random() * Math.PI * 2
        })
      }
    }

    const draw = (t) => {
      ctx.clearRect(0, 0, width, height)
      if (!reduceMotion) scanAngle += 0.008

      ctx.strokeStyle = 'rgba(0, 232, 135, 0.035)'
      ctx.lineWidth = 1
      for (let x = 0; x <= width; x += tile) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, height)
        ctx.stroke()
      }
      for (let y = 0; y <= height; y += tile) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(width, y)
        ctx.stroke()
      }

      for (const p of points) {
        const dx = p.x - mouse.x
        const dy = p.y - mouse.y
        const dMouse = Math.hypot(dx, dy)
        let aDiff = Math.abs(p.angle - scanAngle)
        if (aDiff > Math.PI) aDiff = Math.PI * 2 - aDiff

        const scanGlow = Math.max(0, 1 - aDiff / 0.22)
        const hover = dMouse < mouse.radius

        if (scanGlow > 0 || hover) {
          const alpha = hover
            ? Math.max(0.25, 1 - dMouse / mouse.radius)
            : 0.35 * scanGlow
          ctx.beginPath()
          ctx.arc(p.x, p.y, hover ? 2.6 : 1.4, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(0, 255, 154, ${alpha})`
          ctx.fill()
        }
      }

      if (mouse.active) {
        const near = points.filter(
          p => Math.hypot(p.x - mouse.x, p.y - mouse.y) < mouse.radius
        )
        for (let i = 0; i < near.length; i++) {
          for (let j = i + 1; j < near.length; j++) {
            const a = near[i]
            const b = near[j]
            if (Math.hypot(a.x - b.x, a.y - b.y) <= tile * 1.5) {
              const mx = (a.x + b.x) / 2
              const my = (a.y + b.y) / 2
              const alpha =
                Math.max(
                  0,
                  1 - Math.hypot(mx - mouse.x, my - mouse.y) / mouse.radius
                ) * 0.5
              if (alpha > 0.02) {
                ctx.beginPath()
                ctx.moveTo(a.x, a.y)
                ctx.lineTo(b.x, b.y)
                ctx.strokeStyle = `rgba(0, 232, 135, ${alpha})`
                ctx.stroke()
              }
            }
          }
        }
      }

      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0) p.x = width
        if (p.x > width) p.x = 0
        if (p.y < 0) p.y = height
        if (p.y > height) p.y = 0

        const tw = 0.4 + 0.4 * Math.sin(t * 0.001 + p.phase)
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(0, 255, 154, ${tw * 0.35})`
        ctx.fill()
      }

      if (!reduceMotion) {
        const cx = width / 2
        const cy = height / 2
        const len = Math.max(width, height)
        ctx.beginPath()
        ctx.moveTo(cx, cy)
        ctx.lineTo(cx + Math.cos(scanAngle) * len, cy + Math.sin(scanAngle) * len)
        ctx.strokeStyle = 'rgba(0, 232, 135, 0.06)'
        ctx.lineWidth = 2
        ctx.stroke()
      }

      raf = requestAnimationFrame(draw)
    }

    const onMove = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      mouse.active = true
    }
    const onLeave = () => {
      mouse.active = false
      mouse.x = mouse.y = -1000
    }

    const ro = new ResizeObserver(() => setup())
    ro.observe(canvas)
    window.addEventListener('resize', setup)
    window.visualViewport?.addEventListener('resize', setup)
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseleave', onLeave)

    setup()
    raf = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('resize', setup)
      window.visualViewport?.removeEventListener('resize', setup)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return <canvas ref={ref} className="grid-canvas" />
}