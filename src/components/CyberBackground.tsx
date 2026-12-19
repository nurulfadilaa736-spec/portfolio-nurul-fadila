import { motion, useScroll, useTransform } from 'framer-motion'
import { useEffect, useRef } from 'react'

interface CyberBackgroundProps {
  intense?: boolean
}

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  alpha: number
  isCrimson: boolean
  offset: number
}

/**
 * Minimal abstract radial web SVG — thin architectural threads inspired by dark crimson atmosphere.
 * Purely geometric & subtle; zero logos or characters.
 */
function AbstractWebMesh({ className = '' }: { className?: string }) {
  const spokes = Array.from({ length: 12 }, (_, i) => {
    const angle = (i * 30 * Math.PI) / 180
    return {
      x2: Math.cos(angle) * 520,
      y2: Math.sin(angle) * 520,
    }
  })

  const rings = [110, 195, 290, 390, 495]

  const buildArcPath = (r: number) => {
    const pts = spokes.map((_, i) => {
      const a = (i * 30 * Math.PI) / 180
      return [Math.cos(a) * r, Math.sin(a) * r]
    })
    return (
      pts
        .map((p, i) => {
          const next = pts[(i + 1) % pts.length]
          // Slight inward sag for delicate web curve
          const mx = (p[0] + next[0]) * 0.455
          const my = (p[1] + next[1]) * 0.455
          return `${i === 0 ? `M ${p[0].toFixed(1)} ${p[1].toFixed(1)}` : ''} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${next[0].toFixed(1)} ${next[1].toFixed(1)}`
        })
        .join(' ')
    )
  }

  return (
    <svg
      viewBox="-540 -540 1080 1080"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      {spokes.map((s, idx) => (
        <line
          key={`s-${idx}`}
          x1="0"
          y1="0"
          x2={s.x2}
          y2={s.y2}
          stroke="url(#webThreadGrad)"
          strokeWidth="0.9"
        />
      ))}
      {rings.map((r) => (
        <path
          key={`r-${r}`}
          d={buildArcPath(r)}
          stroke="url(#webRingGrad)"
          strokeWidth="0.85"
        />
      ))}
      <defs>
        <radialGradient id="webThreadGrad" cx="0" cy="0" r="520" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E50924" stopOpacity="0.6" />
          <stop offset="50%" stopColor="#F5F5F5" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#F5F5F5" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="webRingGrad" cx="0" cy="0" r="520" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E50924" stopOpacity="0.45" />
          <stop offset="65%" stopColor="#FFFFFF" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  )
}

export function CyberBackground({ intense = false }: CyberBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const { scrollYProgress } = useScroll()
  const webParallaxA = useTransform(scrollYProgress, [0, 1], [0, -110])
  const webParallaxB = useTransform(scrollYProgress, [0, 1], [0, 95])
  const webRotate = useTransform(scrollYProgress, [0, 1], [0, 22])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let rafId = 0
    let width = window.innerWidth
    let height = window.innerHeight
    let particles: Particle[] = []

    const createParticles = () => {
      const baseCount = width < 640 ? 22 : width < 1024 ? 36 : 48
      const count = intense ? Math.round(baseCount * 1.15) : baseCount
      particles = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.18,
        vy: -(Math.random() * 0.22 + 0.04),
        radius: Math.random() * 1.6 + 0.5,
        alpha: Math.random() * 0.42 + 0.14,
        isCrimson: i % 3 === 0,
        offset: Math.random() * Math.PI * 2,
      }))
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      createParticles()
    }

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height)

      for (const p of particles) {
        if (!prefersReducedMotion) {
          p.x += p.vx
          p.y += p.vy
          if (p.y < -12) {
            p.y = height + 12
            p.x = Math.random() * width
          }
          if (p.x < -12) p.x = width + 12
          if (p.x > width + 12) p.x = -12
        }

        const pulse = 0.65 + Math.sin(time * 0.0014 + p.offset) * 0.35
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = p.isCrimson ? '#E50924' : '#F5F5F5'
        ctx.globalAlpha = p.alpha * pulse
        ctx.fill()
      }

      ctx.globalAlpha = 1
      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(draw)
      }
    }

    resize()
    rafId = window.requestAnimationFrame(draw)
    window.addEventListener('resize', resize, { passive: true })

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [intense])

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#080808]" aria-hidden="true">
      {/* Subtle deep crimson atmospheric gradient washes */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 54% at 78% 24%, rgba(229,9,36,0.16), transparent 64%), radial-gradient(ellipse 56% 48% at 14% 72%, rgba(168,0,22,0.14), transparent 66%), linear-gradient(180deg, #080808 0%, #0b0708 52%, #080808 100%)',
        }}
      />

      {/* Ambient moving crimson glows */}
      <div
        className="ambient-pulse absolute -top-52 -right-36 h-[44rem] w-[44rem] rounded-full blur-[150px]"
        style={{
          background: intense
            ? 'radial-gradient(circle, rgba(229,9,36,0.32) 0%, rgba(168,0,22,0.14) 48%, transparent 74%)'
            : 'radial-gradient(circle, rgba(229,9,36,0.22) 0%, rgba(168,0,22,0.1) 50%, transparent 74%)',
        }}
      />
      <div
        className="absolute top-[38%] -left-56 h-[38rem] w-[38rem] rounded-full blur-[160px]"
        style={{
          background:
            'radial-gradient(circle, rgba(168,0,22,0.19) 0%, rgba(25,25,25,0.08) 55%, transparent 76%)',
        }}
      />
      <div
        className="absolute -bottom-56 right-[14%] h-[36rem] w-[36rem] rounded-full blur-[150px]"
        style={{
          background:
            'radial-gradient(circle, rgba(229,9,36,0.16) 0%, transparent 72%)',
        }}
      />

      {/* Abstract delicate web mesh in top-right & bottom-left corners */}
      <motion.div
        style={{ y: webParallaxA, rotate: webRotate }}
        className={`absolute -top-44 -right-44 h-[42rem] w-[42rem] sm:h-[58rem] sm:w-[58rem] ${
          intense ? 'opacity-32' : 'opacity-22'
        }`}
      >
        <AbstractWebMesh className="h-full w-full" />
      </motion.div>

      <motion.div
        style={{ y: webParallaxB }}
        className={`absolute -bottom-52 -left-44 h-[38rem] w-[38rem] sm:h-[52rem] sm:w-[52rem] ${
          intense ? 'opacity-26' : 'opacity-17'
        }`}
      >
        <AbstractWebMesh className="h-full w-full rotate-45" />
      </motion.div>

      {/* Subtle cinematic red light streaks */}
      <div
        className="light-streak absolute top-[18%] -left-1/4 h-[1px] w-[140%] bg-gradient-to-r from-transparent via-[#E50924]/60 to-transparent"
      />
      <div
        className="light-streak absolute bottom-[28%] -left-1/4 h-[1px] w-[130%] bg-gradient-to-r from-transparent via-[#A80016]/45 to-transparent"
        style={{ animationDelay: '-7s' }}
      />

      {/* Soft liquid light refraction orb */}
      <div className="absolute top-[14%] left-[20%] h-80 w-80 rounded-full bg-white/[0.028] blur-[95px]" />

      {/* Subtle floating dust particles */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Atmospheric vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(8,8,8,0.78)_100%)]" />
    </div>
  )
}
