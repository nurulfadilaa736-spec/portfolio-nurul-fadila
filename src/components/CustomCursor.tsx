import { useEffect, useState } from 'react'

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [pressed, setPressed] = useState(false)
  const [pos, setPos] = useState({ x: -100, y: -100 })
  const [ringPos, setRingPos] = useState({ x: -100, y: -100 })

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!finePointer.matches || reducedMotion.matches) return

    setEnabled(true)
    document.body.classList.add('custom-cursor-enabled')

    let targetX = -100
    let targetY = -100
    let curX = -100
    let curY = -100
    let rafId = 0

    const animateRing = () => {
      curX += (targetX - curX) * 0.18
      curY += (targetY - curY) * 0.18
      setRingPos({ x: curX, y: curY })
      rafId = window.requestAnimationFrame(animateRing)
    }

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX
      targetY = e.clientY
      setPos({ x: e.clientX, y: e.clientY })
      setVisible(true)

      const el = e.target as HTMLElement | null
      const interactive = el?.closest('a, button, [role="button"], input, textarea, [data-cursor="interactive"]')
      setHovering(Boolean(interactive))
    }

    const onDown = () => setPressed(true)
    const onUp = () => setPressed(false)
    const onLeave = () => setVisible(false)

    rafId = window.requestAnimationFrame(animateRing)
    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    document.addEventListener('mouseleave', onLeave)

    return () => {
      document.body.classList.remove('custom-cursor-enabled')
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  if (!enabled) return null

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[120]"
      style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.25s ease' }}
      aria-hidden="true"
    >
      {/* Translucent liquid glass ring */}
      <div
        style={{
          transform: `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%) scale(${
            pressed ? 0.78 : hovering ? 1.5 : 1
          })`,
          transition: 'transform 0.16s ease-out, border-color 0.2s ease, background-color 0.2s ease',
        }}
        className={`fixed top-0 left-0 h-9 w-9 rounded-full border backdrop-blur-[2px] ${
          hovering
            ? 'border-[#E50924] bg-[#E50924]/14 shadow-[0_0_24px_rgba(229,9,36,0.45)]'
            : 'border-white/35 bg-white/[0.03]'
        }`}
      />
      {/* Crisp crimson core dot */}
      <div
        style={{
          transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`,
        }}
        className={`fixed top-0 left-0 rounded-full transition-all duration-150 ${
          hovering
            ? 'h-2 w-2 bg-[#E50924] shadow-[0_0_12px_#E50924]'
            : 'h-1.5 w-1.5 bg-[#F5F5F5] shadow-[0_0_8px_rgba(255,255,255,0.65)]'
        }`}
      />
    </div>
  )
}
