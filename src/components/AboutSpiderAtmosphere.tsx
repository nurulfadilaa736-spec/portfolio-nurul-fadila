import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useEffect, useState, type RefObject } from 'react'

interface RealisticWebProps {
  className?: string
  gradId: string
}

/**
 * Natural thin dark-crimson corner spider web SVG.
 * Pure vector, subtle transparency, non-intrusive.
 */
export function RealisticCornerWeb({ className = '', gradId }: RealisticWebProps) {
  const spokeAngles = [6, 19, 33, 47, 61, 75, 86]
  const radius = 310
  const ringDistances = [36, 70, 108, 150, 196, 246]

  const polar = (r: number, deg: number) => {
    const rad = (deg * Math.PI) / 180
    return {
      x: Number((Math.cos(rad) * r).toFixed(1)),
      y: Number((Math.sin(rad) * r).toFixed(1)),
    }
  }

  const buildArcRow = (r: number, rowIdx: number) =>
    spokeAngles
      .slice(0, -1)
      .map((angle, i) => {
        const nextAngle = spokeAngles[i + 1]
        const r1 = r + ((i + rowIdx) % 2 === 0 ? -3 : 4)
        const r2 = r + ((i + rowIdx + 1) % 2 === 0 ? -2 : 3)
        const p1 = polar(r1, angle)
        const p2 = polar(r2, nextAngle)
        const midAngle = (angle + nextAngle) / 2
        const cp = polar(Math.min(r1, r2) * 0.87, midAngle)
        return `M ${p1.x} ${p1.y} Q ${cp.x} ${cp.y} ${p2.x} ${p2.y}`
      })
      .join(' ')

  return (
    <svg viewBox="0 0 330 330" className={className} fill="none" aria-hidden="true">
      <defs>
        <radialGradient id={gradId} cx="0" cy="0" r="310" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E50924" stopOpacity="0.52" />
          <stop offset="50%" stopColor="#A80016" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#A80016" stopOpacity="0" />
        </radialGradient>
      </defs>
      {spokeAngles.map((deg, idx) => {
        const end = polar(radius + (idx % 2 === 0 ? 10 : -8), deg)
        return (
          <line
            key={`spoke-${deg}`}
            x1="0"
            y1="0"
            x2={end.x}
            y2={end.y}
            stroke={`url(#${gradId})`}
            strokeWidth={idx === 0 || idx === spokeAngles.length - 1 ? '1.15' : '0.85'}
          />
        )
      })}
      {ringDistances.map((r, rowIdx) => (
        <path
          key={`ring-${r}`}
          d={buildArcRow(r, rowIdx)}
          stroke={`url(#${gradId})`}
          strokeWidth={rowIdx < 3 ? '0.85' : '0.7'}
        />
      ))}
    </svg>
  )
}

interface AboutSpiderAtmosphereProps {
  sectionRef: RefObject<HTMLElement | null>
}

/**
 * Refined About Me decoration:
 * ONLY ONE hanging black-and-red Spider-Man (spider-3d.png) at top-right,
 * subtle corner dark-red webs, and lightweight CSS crawling spiders along edges.
 */
export function AboutSpiderAtmosphere({ sectionRef }: AboutSpiderAtmosphereProps) {
  const [heroLoaded, setHeroLoaded] = useState(true)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const smoothX = useSpring(mouseX, { stiffness: 60, damping: 24 })
  const smoothY = useSpring(mouseY, { stiffness: 60, damping: 24 })

  const webTRx = useTransform(smoothX, [-1, 1], [-10, 10])
  const webTRy = useTransform(smoothY, [-1, 1], [-6, 6])
  const webBLx = useTransform(smoothX, [-1, 1], [8, -8])
  const webBLy = useTransform(smoothY, [-1, 1], [6, -6])
  const heroX = useTransform(smoothX, [-1, 1], [-8, 12])

  // Prevent unused warning while keeping subtle sectionRef prop contract
  void sectionRef

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const onMove = (e: MouseEvent) => {
      mouseX.set((e.clientX / window.innerWidth) * 2 - 1)
      mouseY.set((e.clientY / window.innerHeight) * 2 - 1)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [mouseX, mouseY])

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Soft atmospheric crimson glow solely behind the top-right hanging Spider-Man */}
      <div
        className="absolute top-[6%] -right-24 hidden h-[28rem] w-[24rem] rounded-full blur-[120px] xl:block"
        style={{
          background:
            'radial-gradient(circle, rgba(229,9,36,0.2) 0%, rgba(168,0,22,0.07) 55%, transparent 78%)',
        }}
      />

      {/* Subtle Top-Right Corner Web */}
      <motion.div
        style={{ x: webTRx, y: webTRy }}
        className="absolute -top-4 -right-4 h-[210px] w-[210px] opacity-60 sm:h-[270px] sm:w-[270px] lg:h-[320px] lg:w-[320px]"
      >
        <RealisticCornerWeb gradId="aboutWebTR" className="h-full w-full -scale-x-100" />
      </motion.div>

      {/* Subtle Bottom-Left Corner Web */}
      <motion.div
        style={{ x: webBLx, y: webBLy }}
        className="absolute -bottom-4 -left-4 h-[190px] w-[190px] opacity-48 sm:h-[240px] sm:w-[240px] lg:h-[290px] lg:w-[290px]"
      >
        <RealisticCornerWeb gradId="aboutWebBL" className="h-full w-full -scale-y-100" />
      </motion.div>

      {/* KEPT SINGLE CHARACTER: Black-and-Red Spider-Man hanging upside down at top-right */}
      {heroLoaded && (
        <motion.div
          style={{ x: heroX }}
          className="absolute top-0 right-0 z-[1] hidden xl:block 2xl:right-5"
        >
          <div className="spider-sway-natural">
            <img
              src="/images/spider-3d.png"
              alt=""
              loading="lazy"
              onError={() => setHeroLoaded(false)}
              style={{
                filter:
                  'drop-shadow(0 0 22px rgba(229, 9, 36, 0.36)) drop-shadow(0 18px 30px rgba(0, 0, 0, 0.85))',
              }}
              className="w-[185px] max-w-none select-none object-contain opacity-92 2xl:w-[235px]"
            />
          </div>
        </motion.div>
      )}
    </div>
  )
}
