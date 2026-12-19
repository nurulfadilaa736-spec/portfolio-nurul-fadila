import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import { CyberBackground } from './CyberBackground'

interface WelcomeScreenProps {
  onEnter: () => void
}

const LOADING_MESSAGES = [
  'Initializing dark glass interface...',
  'Rendering atmospheric lighting...',
  'Indexing certificate archive...',
  'Synchronizing ambient soundtrack...',
  'Ready to enter.',
]

export function WelcomeScreen({ onEnter }: WelcomeScreenProps) {
  const [progress, setProgress] = useState(0)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const start = performance.now()
    const duration = 2200
    let rafId = 0

    const tick = (now: number) => {
      const elapsed = now - start
      const t = Math.min(1, elapsed / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      setProgress(Math.round(eased * 100))
      if (t < 1) {
        rafId = window.requestAnimationFrame(tick)
      } else {
        setReady(true)
      }
    }

    rafId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(rafId)
  }, [])

  const messageIndex = Math.min(
    LOADING_MESSAGES.length - 1,
    Math.floor((progress / 100) * LOADING_MESSAGES.length),
  )

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03, filter: 'blur(10px)' }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[100] flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#080808] px-6 py-12 text-[#F5F5F5]"
    >
      <CyberBackground intense />

      {/* Minimal top status bar */}
      <div className="absolute top-6 inset-x-6 mx-auto flex max-w-6xl items-center justify-between font-mono text-xs uppercase tracking-[0.24em] text-[#A1A1A1]">
        <span className="flex items-center gap-2.5">
          <span className="h-2 w-2 rounded-full bg-[#E50924] shadow-[0_0_12px_#E50924]" />
          PORTFOLIO // 2026
        </span>
        <span className="hidden sm:inline">LIQUID GLASS EDITION</span>
      </div>

      {/* Main Welcome Centerpiece */}
      <div className="relative z-10 flex w-full max-w-4xl flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="liquid-glass-subtle mb-7 inline-flex items-center gap-3 rounded-full border border-[#E50924]/35 px-5 py-2 font-mono text-xs uppercase tracking-[0.26em] text-[#F5F5F5]/90"
        >
          <span className="h-2 w-2 rounded-full bg-[#E50924] shadow-[0_0_10px_#E50924]" />
          WELCOME TO MY DIGITAL WORLD
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 26, letterSpacing: '0.1em' }}
          animate={{ opacity: 1, y: 0, letterSpacing: '-0.03em' }}
          transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-[var(--font-display)] text-5xl font-extrabold uppercase leading-[0.98] sm:text-7xl lg:text-[5.5rem]"
        >
          <span className="liquid-silver-text">NURUL</span>{' '}
          <span className="crimson-text">FADILA</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.25 }}
          className="mt-5 font-[var(--font-accent)] text-lg font-medium uppercase tracking-[0.34em] text-[#F5F5F5]/80 sm:text-2xl"
        >
          WEB DEVELOPER
        </motion.p>

        {/* Translucent Crimson Progress Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.38 }}
          className="liquid-glass mt-11 w-full max-w-md rounded-2xl p-5"
        >
          <div className="mb-3 flex items-center justify-between font-mono text-xs">
            <span className="truncate pr-3 text-[#A1A1A1]">{LOADING_MESSAGES[messageIndex]}</span>
            <span className="shrink-0 font-semibold text-[#E50924]">{progress}%</span>
          </div>

          <div className="relative h-2 w-full overflow-hidden rounded-full bg-white/[0.08]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#A80016] via-[#E50924] to-[#ff3b54] shadow-[0_0_18px_rgba(229,9,36,0.75)] transition-[width] duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="mt-2.5 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-[#A1A1A1]/70">
            <span>00%</span>
            <span>{ready ? 'READY' : 'LOADING'}</span>
            <span>100%</span>
          </div>
        </motion.div>

        {/* Liquid Glass Enter Button */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: ready ? 1 : 0.4, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mt-10"
        >
          <button
            type="button"
            onClick={onEnter}
            disabled={!ready}
            className={`group relative inline-flex items-center gap-3.5 overflow-hidden rounded-full px-9 py-4 font-[var(--font-display)] text-sm font-semibold uppercase tracking-[0.2em] transition-all duration-300 sm:text-base ${
              ready
                ? 'liquid-glass crimson-rim text-white shadow-[0_14px_40px_rgba(0,0,0,0.6),0_0_32px_rgba(229,9,36,0.34)] hover:scale-[1.03] hover:bg-[#E50924]/25 hover:shadow-[0_18px_50px_rgba(0,0,0,0.7),0_0_46px_rgba(229,9,36,0.52)] active:scale-[0.98]'
                : 'cursor-wait border border-white/10 bg-white/[0.04] text-[#A1A1A1]'
            }`}
          >
            {ready && (
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            )}
            <span className="relative z-10">ENTER PORTFOLIO</span>
            <ArrowRight className="relative z-10 h-5 w-5 text-[#E50924] transition-all duration-300 group-hover:translate-x-1 group-hover:text-white" />
          </button>

          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#A1A1A1]/75">
            {ready
              ? 'Klik untuk masuk • Musik latar dimulai dengan fade-in halus'
              : 'Mempersiapkan pengalaman visual...'}
          </p>
        </motion.div>
      </div>
    </motion.div>
  )
}
