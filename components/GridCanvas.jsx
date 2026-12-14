import { useEffect, useRef } from 'react'

export default function GridCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    
    let width, height, animationId
    let gridPoints = []
    let particles = []
    const tileSize = 44
    const mouse = { x: -1000, y: -1000, radius: 200, active: false }
    let scanAngle = 0

    function resize() {
      width = canvas.width = window.innerWidth * window.devicePixelRatio
      height = canvas.height = window.innerHeight * window.devicePixelRatio
      canvas.style.width = window.innerWidth + 'px'
      canvas.style.height = window.innerHeight + 'px'
      ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0)
      width = window.innerWidth
      height = window.innerHeight
      createGrid()
      createParticles()
    }

    function createGrid() {
      gridPoints = []
      const cols = Math.ceil(width / tileSize) + 1
      const rows = Math.ceil(height / tileSize) + 1
      const cx = width / 2
      const cy = height / 2
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const px = x * tileSize
          const py = y * tileSize
          const dx = px - cx
          const dy = py - cy
          gridPoints.push({
            x: px, y: py,
            angle: Math.atan2(dy, dx),
            dist: Math.sqrt(dx*dx + dy*dy)
          })
        }
      }
    }

    function createParticles() {
      particles = []
      const count = Math.min(30, Math.floor((width * height) / 50000))
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.2,
          vy: (Math.random() - 0.5) * 0.2,
          size: Math.random() * 1.5 + 0.5,
          phase: Math.random() * Math.PI * 2
        })
      }
    }

    function draw(time) {
      ctx.clearRect(0, 0, width, height)
      if (!reduceMotion) scanAngle += 0.008
      
      const cx = width / 2
      const cy = height / 2

      // base grid
      ctx.strokeStyle = 'rgba(0, 232, 135, 0.035)'
      ctx.lineWidth = 1
      for (let x = 0; x <= width; x += tileSize) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, height); ctx.stroke()
      }
      for (let y = 0; y <= height; y += tileSize) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke()
      }

      // scanned + hover nodes
      gridPoints.forEach(p => {
        const dx = p.x - mouse.x
        const dy = p.y - mouse.y
        const distToMouse = Math.hypot(dx, dy)
        
        let angleDiff = Math.abs(p.angle - scanAngle)
        if (angleDiff > Math.PI) angleDiff = Math.PI * 2 - angleDiff
        
        const scanProximity = Math.max(0, 1 - angleDiff / 0.2)
        const isScanned = angleDiff < 0.2
        const isHover = distToMouse < mouse.radius

        if (isScanned || isHover) {
          const alpha = isHover 
            ? Math.max(0.3, 1 - distToMouse / mouse.radius) 
            : 0.35 * scanProximity
          
          ctx.beginPath()
          ctx.arc(p.x, p.y, isHover ? 2.5 : 1.5, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(0, 255, 154, ${alpha})`
          ctx.fill()
        }
      })

      // connections only within mouse radius
      if (mouse.active) {
        const nearby = gridPoints.filter(p => Math.hypot(p.x - mouse.x, p.y - mouse.y) < mouse.radius)
        for (let i = 0; i < nearby.length; i++) {
          for (let j = i + 1; j < nearby.length; j++) {
            const a = nearby[i], b = nearby[j]
            const dist = Math.hypot(a.x - b.x, a.y - b.y)
            if (dist <= tileSize * 1.5) {
              const mid = Math.hypot((a.x + b.x)/2 - mouse.x, (a.y + b.y)/2 - mouse.y)
              const alpha = Math.max(0, 1 - mid / mouse.radius) * 0.5
              if (alpha > 0.02) {
                ctx.beginPath()
                ctx.moveTo(a.x, a.y)
                ctx.lineTo(b.x, b.y)
                ctx.strokeStyle = `rgba(0, 232, 135, ${alpha})`
                ctx.lineWidth = 1
                ctx.stroke()
              }
            }
          }
        }
      }

      // floating particles
      particles.forEach(p => {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0) p.x = width
        if (p.x > width) p.x = 0
        if (p.y < 0) p.y = height
        if (p.y > height) p.y = 0
        
        const twinkle = 0.4 + 0.4 * Math.sin(time * 0.001 + p.phase)
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(0, 255, 154, ${twinkle * 0.4})`
        ctx.fill()
      })

      // radar sweep
      if (!reduceMotion) {
        ctx.beginPath()
        ctx.moveTo(cx, cy)
        const sweepLength = Math.max(width, height)
        ctx.lineTo(cx + Math.cos(scanAngle) * sweepLength, cy + Math.sin(scanAngle) * sweepLength)
        ctx.strokeStyle = 'rgba(0, 232, 135, 0.06)'
        ctx.lineWidth = 2
        ctx.stroke()
      }

      animationId = requestAnimationFrame(draw)
    }

    function onMouseMove(e) {
      mouse.x = e.clientX
      mouse.y = e.clientY
      mouse.active = true
    }

    function onMouseLeave() {
      mouse.x = -1000
      mouse.y = -1000
      mouse.active = false
    }

    resize()
    animationId = requestAnimationFrame(draw)
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseleave', onMouseLeave)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseleave', onMouseLeave)
    }
  }, [])

  return <canvas ref={canvasRef} className="grid-canvas" />
}