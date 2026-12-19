import { motion } from 'framer-motion'
import { Pause, Play } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'

interface AutoScrollControllerProps {
  entered: boolean
}

const SCROLL_SPEED_PX_PER_SEC = 42
const INITIAL_START_DELAY_MS = 1400
const NAV_PAUSE_MS = 5500

/**
 * Floating Liquid Glass Dark Red controller for automatic smooth scrolling.
 * Uses sub-pixel requestAnimationFrame accumulation with behavior:'instant'
 * so scrolling stays silky smooth even when CSS scroll-behavior:smooth is active.
 */
export function AutoScrollController({ entered }: AutoScrollControllerProps) {
  const [isScrolling, setIsScrolling] = useState(false)
  const [isAtBottom, setIsAtBottom] = useState(false)

  const rafRef = useRef<number | null>(null)
  const startTimerRef = useRef<number | null>(null)
  const navResumeTimerRef = useRef<number | null>(null)
  const lastTimeRef = useRef<number | null>(null)
  const virtualYRef = useRef(0)
  const activeRef = useRef(false)
  const userPausedRef = useRef(false)

  const stopLoop = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
    lastTimeRef.current = null
  }, [])

  const clearTimers = useCallback(() => {
    if (startTimerRef.current !== null) {
      window.clearTimeout(startTimerRef.current)
      startTimerRef.current = null
    }
    if (navResumeTimerRef.current !== null) {
      window.clearTimeout(navResumeTimerRef.current)
      navResumeTimerRef.current = null
    }
  }, [])

  const runLoop = useCallback(() => {
    stopLoop()
    virtualYRef.current = window.scrollY
    lastTimeRef.current = null

    const tick = (now: number) => {
      if (!activeRef.current) {
        stopLoop()
        return
      }

      // Pause cleanly without losing state while a modal locks body scroll
      if (document.body.style.overflow === 'hidden') {
        lastTimeRef.current = now
        virtualYRef.current = window.scrollY
        rafRef.current = window.requestAnimationFrame(tick)
        return
      }

      if (lastTimeRef.current === null) {
        lastTimeRef.current = now
        rafRef.current = window.requestAnimationFrame(tick)
        return
      }

      const dt = Math.min(0.05, (now - lastTimeRef.current) / 1000)
      lastTimeRef.current = now

      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight,
      )

      if (maxScroll <= 0 || window.scrollY >= maxScroll - 2) {
        activeRef.current = false
        setIsScrolling(false)
        setIsAtBottom(true)
        stopLoop()
        return
      }

      const nextY = Math.min(maxScroll, virtualYRef.current + SCROLL_SPEED_PX_PER_SEC * dt)
      virtualYRef.current = nextY
      window.scrollTo({ top: nextY, behavior: 'instant' as ScrollBehavior })

      if (nextY >= maxScroll - 2) {
        activeRef.current = false
        setIsScrolling(false)
        setIsAtBottom(true)
        stopLoop()
        return
      }

      rafRef.current = window.requestAnimationFrame(tick)
    }

    rafRef.current = window.requestAnimationFrame(tick)
  }, [stopLoop])

  const pauseScrolling = useCallback(
    (byUser: boolean) => {
      clearTimers()
      activeRef.current = false
      setIsScrolling(false)
      if (byUser) {
        userPausedRef.current = true
      }
      stopLoop()
    },
    [clearTimers, stopLoop],
  )

  const startScrolling = useCallback(
    (fromUserButton = false) => {
      clearTimers()
      if (fromUserButton) {
        userPausedRef.current = false
      }

      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight,
      )

      // If user hits Play while already at the bottom, gently return to top first
      if (maxScroll > 0 && window.scrollY >= maxScroll - 8) {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        setIsAtBottom(false)
        startTimerRef.current = window.setTimeout(() => {
          if (userPausedRef.current) return
          activeRef.current = true
          setIsScrolling(true)
          runLoop()
        }, 700)
        return
      }

      setIsAtBottom(false)
      activeRef.current = true
      setIsScrolling(true)
      runLoop()
    },
    [clearTimers, runLoop],
  )

  // Start automatically after entering the portfolio (respecting prefers-reduced-motion)
  useEffect(() => {
    if (!entered) return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      userPausedRef.current = true
      return
    }

    startTimerRef.current = window.setTimeout(() => {
      if (!userPausedRef.current) {
        startScrolling(false)
      }
    }, INITIAL_START_DELAY_MS)

    return () => {
      clearTimers()
      activeRef.current = false
      stopLoop()
    }
  }, [entered, clearTimers, startScrolling, stopLoop])

  // Yield immediately to manual user scroll/touch/navbar navigation
  useEffect(() => {
    if (!entered) return

    const onManualScrollIntent = () => {
      if (activeRef.current) {
        // Pause cleanly so auto-scroll never fights the user's wheel or touch
        pauseScrolling(true)
      }
    }

    const onManualNav = () => {
      if (!activeRef.current && userPausedRef.current) return
      // Temporarily pause while Navbar smooth-scrolls to the chosen section
      clearTimers()
      activeRef.current = false
      setIsScrolling(false)
      stopLoop()
      if (!userPausedRef.current) {
        navResumeTimerRef.current = window.setTimeout(() => {
          if (!userPausedRef.current) {
            startScrolling(false)
          }
        }, NAV_PAUSE_MS)
      }
    }

    const onScrollTrackBottom = () => {
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight,
      )
      setIsAtBottom(maxScroll > 0 && window.scrollY >= maxScroll - 8)
    }

    window.addEventListener('wheel', onManualScrollIntent, { passive: true })
    window.addEventListener('touchmove', onManualScrollIntent, { passive: true })
    window.addEventListener('portfolio:manual-nav', onManualNav)
    window.addEventListener('scroll', onScrollTrackBottom, { passive: true })

    return () => {
      window.removeEventListener('wheel', onManualScrollIntent)
      window.removeEventListener('touchmove', onManualScrollIntent)
      window.removeEventListener('portfolio:manual-nav', onManualNav)
      window.removeEventListener('scroll', onScrollTrackBottom)
    }
  }, [entered, clearTimers, pauseScrolling, startScrolling, stopLoop])

  const handleToggle = () => {
    if (isScrolling) {
      pauseScrolling(true)
    } else {
      startScrolling(true)
    }
  }

  if (!entered) return null

  return (
    <motion.aside
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6"
      aria-label="Kontrol auto scroll"
    >
      <button
        type="button"
        onClick={handleToggle}
        className="liquid-glass crimson-rim group flex items-center gap-2.5 rounded-full px-3 py-2 shadow-[0_14px_38px_rgba(0,0,0,0.68),0_0_22px_rgba(229,9,36,0.16)] transition-all duration-300 hover:border-[#E50924]/70 hover:shadow-[0_16px_44px_rgba(0,0,0,0.75),0_0_28px_rgba(229,9,36,0.3)] active:scale-95 sm:px-3.5"
        aria-label={isScrolling ? 'Hentikan auto scroll' : 'Jalankan auto scroll'}
        title={isScrolling ? 'Pause Auto Scroll' : isAtBottom ? 'Scroll dari Atas' : 'Play Auto Scroll'}
      >
        <span
          className={`flex h-8 w-8 items-center justify-center rounded-full border transition sm:h-9 sm:w-9 ${
            isScrolling
              ? 'border-[#E50924] bg-[#E50924] text-white shadow-[0_0_16px_rgba(229,9,36,0.5)]'
              : 'border-[#E50924]/55 bg-[#E50924]/18 text-[#F5F5F5] group-hover:bg-[#E50924] group-hover:text-white'
          }`}
        >
          {isScrolling ? (
            <Pause className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          ) : (
            <Play className="h-3.5 w-3.5 translate-x-[1px] sm:h-4 sm:w-4" />
          )}
        </span>

        <span className="hidden flex-col items-start pr-1 text-left sm:flex">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E50924]">
            {isScrolling ? 'Auto Scroll' : 'Paused'}
          </span>
          <span className="font-mono text-[11px] text-[#A1A1A1]">
            {isScrolling ? 'Scrolling' : isAtBottom ? 'Replay' : 'Resume'}
          </span>
        </span>
      </button>
    </motion.aside>
  )
}
