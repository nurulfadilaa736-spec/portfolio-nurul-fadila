import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { AboutSection } from './components/AboutSection'
import { AutoScrollController } from './components/AutoScrollController'
import { CertificatesSection } from './components/CertificatesSection'
import { ContactSection } from './components/ContactSection'
import { CustomCursor } from './components/CustomCursor'
import { CyberBackground } from './components/CyberBackground'
import { EducationSection } from './components/EducationSection'
import { ExperienceSection } from './components/ExperienceSection'
import { HeroSection } from './components/HeroSection'
import { MusicController } from './components/MusicController'
import { Navbar } from './components/Navbar'
import { ProjectsSection } from './components/ProjectsSection'
import { SkillsSection } from './components/SkillsSection'
import { SpiderAmbientDecor } from './components/SpiderAmbientDecor'
import { WelcomeScreen } from './components/WelcomeScreen'
import { PROFILE } from './data/portfolio'

const TARGET_VOLUME = 0.36
const START_VOLUME = 0.015
const FADE_IN_DURATION_MS = 6500

export default function App() {
  const [entered, setEntered] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [volume, setVolume] = useState(START_VOLUME)

  const audioRef = useRef<HTMLAudioElement | null>(null)
  const fadeRafRef = useRef<number | null>(null)
  const fadeCompletedRef = useRef(false)

  const clearFade = useCallback(() => {
    if (fadeRafRef.current !== null) {
      window.cancelAnimationFrame(fadeRafRef.current)
      fadeRafRef.current = null
    }
  }, [])

  const startFadeIn = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    clearFade()

    const startTime = performance.now()
    const initialVol = fadeCompletedRef.current ? TARGET_VOLUME : START_VOLUME
    audio.volume = initialVol
    setVolume(initialVol)

    if (fadeCompletedRef.current) return

    const step = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(1, elapsed / FADE_IN_DURATION_MS)
      const eased =
        progress < 0.5
          ? 2 * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 2) / 2
      const nextVol = START_VOLUME + (TARGET_VOLUME - START_VOLUME) * eased

      if (audioRef.current) {
        audioRef.current.volume = nextVol
      }
      setVolume(nextVol)

      if (progress < 1) {
        fadeRafRef.current = window.requestAnimationFrame(step)
      } else {
        fadeCompletedRef.current = true
        fadeRafRef.current = null
      }
    }

    fadeRafRef.current = window.requestAnimationFrame(step)
  }, [clearFade])

  const handleEnterPortfolio = useCallback(() => {
    setEntered(true)
    const audio = audioRef.current
    if (!audio) return

    audio.loop = true
    audio.muted = false
    audio.volume = START_VOLUME
    setIsMuted(false)

    audio
      .play()
      .then(() => {
        setIsPlaying(true)
        startFadeIn()
      })
      .catch(() => {
        setIsPlaying(false)
      })
  }, [startFadeIn])

  const handleTogglePlay = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return

    if (audio.paused) {
      audio
        .play()
        .then(() => {
          setIsPlaying(true)
          if (!fadeCompletedRef.current) {
            startFadeIn()
          } else {
            audio.volume = TARGET_VOLUME
            setVolume(TARGET_VOLUME)
          }
        })
        .catch(() => setIsPlaying(false))
    } else {
      clearFade()
      audio.pause()
      setIsPlaying(false)
    }
  }, [clearFade, startFadeIn])

  const handleToggleMute = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    const nextMuted = !audio.muted
    audio.muted = nextMuted
    setIsMuted(nextMuted)
  }, [])

  useEffect(() => {
    return () => {
      clearFade()
    }
  }, [clearFade])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="relative min-h-screen bg-[#080808] text-[#F5F5F5]">
      {/* Persistent root-level audio element (never resets on section navigation) */}
      <audio ref={audioRef} src={PROFILE.musicPath} loop preload="auto" />

      {/* Custom liquid glass cursor (desktop only) */}
      <CustomCursor />

      {/* Fullscreen Welcome Screen */}
      <AnimatePresence>
        {!entered && <WelcomeScreen onEnter={handleEnterPortfolio} />}
      </AnimatePresence>

      {/* Main Portfolio Experience */}
      <div className={entered ? 'block' : 'h-screen overflow-hidden'}>
        <CyberBackground />
        {entered && <SpiderAmbientDecor />}
        <Navbar />

        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: entered ? 1 : 0 }}
          transition={{ duration: 0.7, delay: 0.12 }}
          className="relative z-10"
        >
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <CertificatesSection />
          <EducationSection />
          <ExperienceSection />
          <ContactSection />

          {/* Liquid Glass Footer */}
          <footer className="border-t border-white/10 bg-[#080808]/85 py-10 backdrop-blur-xl">
            <div className="page-shell flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
              <div>
                <div className="font-[var(--font-display)] text-base font-bold tracking-[0.14em] text-[#F5F5F5]">
                  NURUL <span className="text-[#E50924]">FADILA</span>
                </div>
                <p className="type-meta mt-1 font-mono text-[#A1A1A1]">
                  © 2026 Nurul Fadila • Web Developer &amp; Digital Business Student
                </p>
              </div>

              <button
                type="button"
                onClick={scrollToTop}
                className="liquid-glass-subtle type-meta inline-flex items-center gap-2 rounded-full px-6 py-3 font-mono uppercase tracking-[0.14em] text-[#F5F5F5] transition hover:border-[#E50924] hover:text-[#E50924]"
              >
                Back to top
                <ArrowUp className="h-4 w-4" />
              </button>
            </div>
          </footer>
        </motion.main>

        {/* Persistent floating Liquid Glass music controller */}
        <MusicController
          visible={entered}
          isPlaying={isPlaying}
          isMuted={isMuted}
          volume={volume}
          onTogglePlay={handleTogglePlay}
          onToggleMute={handleToggleMute}
        />

        {/* Persistent floating Liquid Glass auto-scroll controller */}
        <AutoScrollController entered={entered} />
      </div>
    </div>
  )
}
