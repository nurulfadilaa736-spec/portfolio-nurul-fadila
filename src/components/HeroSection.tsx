import { motion } from 'framer-motion'
import { ArrowDownRight, Award, ImagePlus, Mail } from 'lucide-react'
import { useEffect, useState } from 'react'
import { PROFILE } from '../data/portfolio'

function useTypingEffect(phrases: readonly string[], typingSpeed = 68, deletingSpeed = 38, pauseMs = 1750) {
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [text, setText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const current = phrases[phraseIndex]
    let timeout = 0

    if (!isDeleting && text === current) {
      timeout = window.setTimeout(() => setIsDeleting(true), pauseMs)
    } else if (isDeleting && text === '') {
      setIsDeleting(false)
      setPhraseIndex((prev) => (prev + 1) % phrases.length)
    } else {
      timeout = window.setTimeout(
        () => {
          setText((prev) =>
            isDeleting ? current.slice(0, prev.length - 1) : current.slice(0, prev.length + 1),
          )
        },
        isDeleting ? deletingSpeed : typingSpeed,
      )
    }

    return () => window.clearTimeout(timeout)
  }, [text, isDeleting, phraseIndex, phrases, typingSpeed, deletingSpeed, pauseMs])

  return text
}

/**
 * Delicate abstract radial spider web vector positioned strictly behind the portrait.
 */
function FrameWebBackplate() {
  const spokes = Array.from({ length: 10 }, (_, i) => {
    const a = (i * 36 * Math.PI) / 180
    return { x2: Math.cos(a) * 280, y2: Math.sin(a) * 280 }
  })

  const buildRing = (r: number) => {
    const pts = spokes.map((_, i) => {
      const a = (i * 36 * Math.PI) / 180
      return [Math.cos(a) * r, Math.sin(a) * r]
    })
    return pts
      .map((p, i) => {
        const next = pts[(i + 1) % pts.length]
        const mx = (p[0] + next[0]) * 0.45
        const my = (p[1] + next[1]) * 0.45
        return `${i === 0 ? `M ${p[0].toFixed(1)} ${p[1].toFixed(1)}` : ''} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${next[0].toFixed(1)} ${next[1].toFixed(1)}`
      })
      .join(' ')
  }

  return (
    <svg
      viewBox="-290 -290 580 580"
      className="pointer-events-none absolute top-[46%] left-1/2 z-[1] h-[112%] w-[112%] -translate-x-1/2 -translate-y-1/2 opacity-42"
      fill="none"
      aria-hidden="true"
    >
      {spokes.map((s, idx) => (
        <line
          key={`fs-${idx}`}
          x1="0"
          y1="0"
          x2={s.x2}
          y2={s.y2}
          stroke="url(#frameWebStroke)"
          strokeWidth="0.9"
        />
      ))}
      {[68, 122, 180, 240].map((r) => (
        <path
          key={`fr-${r}`}
          d={buildRing(r)}
          stroke="url(#frameWebStroke)"
          strokeWidth="0.85"
        />
      ))}
      <defs>
        <radialGradient id="frameWebStroke" cx="0" cy="0" r="275" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E50924" stopOpacity="0.85" />
          <stop offset="52%" stopColor="#F5F5F5" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#E50924" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  )
}

export function HeroSection() {
  const typedText = useTypingEffect(PROFILE.typingPhrases)
  const [imgStatus, setImgStatus] = useState<'loading' | 'loaded' | 'missing'>('loading')

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center pt-32 pb-20 lg:pt-36 lg:pb-24"
    >
      <div className="page-shell grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12 xl:gap-16">
        {/* Left Dominant Typography Column */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 xl:col-span-7"
        >
          <div className="type-meta liquid-glass-subtle mb-6 inline-flex items-center gap-3 rounded-full border border-[#E50924]/40 px-5 py-2 font-mono font-medium uppercase tracking-[0.22em] text-[#F5F5F5]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#E50924] shadow-[0_0_12px_#E50924]" />
            <span>HELLO, I&apos;M</span>
          </div>

          {/* Monumental 90–110px responsive desktop name */}
          <h1 className="type-hero-name font-[var(--font-display)] font-extrabold uppercase">
            <span className="block liquid-silver-text">NURUL</span>
            <span className="block crimson-text">FADILA</span>
          </h1>

          {/* Role Subheading */}
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <span className="type-subheading inline-flex items-center gap-2.5 rounded-full border border-[#E50924]/50 bg-[#E50924]/16 px-6 py-2.5 font-[var(--font-accent)] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#E50924] shadow-[0_0_10px_#E50924]" />
              {PROFILE.role.toUpperCase()}
            </span>
            <span className="type-meta font-mono text-[#A1A1A1]">
              {PROFILE.education.university} • {PROFILE.education.semester}
            </span>
          </div>

          {/* Typing line */}
          <div className="type-subheading mt-6 min-h-[2.2rem] font-mono text-[#F5F5F5]/90">
            <span className="text-[#E50924]">&gt; </span>
            <span>{typedText}</span>
            <span className="typing-cursor" aria-hidden="true" />
          </div>

          {/* Tagline */}
          <p className="mt-6 max-w-2xl font-[var(--font-accent)] text-xl font-medium leading-relaxed text-[#F5F5F5]/92 sm:text-2xl lg:text-[1.6rem]">
            Crafting Digital Experiences,
            <br className="hidden sm:block" />{' '}
            <span className="text-[#A1A1A1]">Building the Future.</span>
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="group inline-flex items-center gap-3 rounded-full border border-[#E50924]/75 bg-gradient-to-r from-[#E50924] to-[#A80016] px-8 py-4 font-[var(--font-display)] text-[15px] font-semibold uppercase tracking-[0.1em] text-white shadow-[0_14px_38px_rgba(229,9,36,0.4)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_18px_50px_rgba(229,9,36,0.58)] active:scale-[0.98]"
            >
              <span>Lihat Proyek</span>
              <ArrowDownRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo('certificates')}
              className="liquid-glass liquid-glass-hover inline-flex items-center gap-2.5 rounded-full px-8 py-4 font-[var(--font-display)] text-[15px] font-semibold tracking-wide text-[#F5F5F5]"
            >
              <Award className="h-5 w-5 text-[#E50924]" />
              <span>8 Sertifikat</span>
            </button>

            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="liquid-glass-subtle inline-flex items-center gap-2.5 rounded-full px-7 py-4 font-[var(--font-accent)] text-[15px] font-medium text-[#F5F5F5]/90 transition hover:border-[#E50924]/55 hover:text-white"
            >
              <Mail className="h-5 w-5 text-[#E50924]" />
              <span>Hubungi Saya</span>
            </button>
          </div>

          {/* Wide translucent stats strip */}
          <div className="mt-12 grid max-w-xl grid-cols-3 gap-4">
            {[
              { value: '06', label: 'Proyek' },
              { value: '08', label: 'Sertifikat PDF' },
              { value: 'SMT 5', label: 'Bisnis Digital' },
            ].map((item) => (
              <div
                key={item.label}
                className="liquid-glass-subtle rounded-2xl px-5 py-4 text-center sm:text-left"
              >
                <div className="font-[var(--font-display)] text-2xl font-bold text-[#F5F5F5] sm:text-3xl">
                  {item.value}
                </div>
                <div className="type-meta mt-1 font-mono uppercase tracking-[0.12em] text-[#A1A1A1]">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Liquid Glass Spider Aesthetic Portrait Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex items-center justify-center lg:col-span-6 xl:col-span-5"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
            className="relative w-full max-w-[490px] xl:max-w-[560px]"
          >
            {/* Outer cinematic crimson ambient glow */}
            <div
              className="ambient-pulse pointer-events-none absolute -inset-8 rounded-[3.2rem] bg-[radial-gradient(circle_at_50%_46%,rgba(229,9,36,0.44)_0%,rgba(168,0,22,0.22)_42%,transparent_72%)] blur-[54px]"
              aria-hidden="true"
            />

            {/* Outer transparent rotating crimson orbit ring */}
            <div
              className="orbit-spin-slow pointer-events-none absolute -inset-4 hidden rounded-full border border-dashed border-[#E50924]/28 sm:block xl:-inset-6"
              aria-hidden="true"
            >
              <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#E50924] shadow-[0_0_16px_#E50924]" />
              <span className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#F5F5F5]/80 shadow-[0_0_12px_rgba(255,255,255,0.7)]" />
            </div>

            {/* Integrated outer corner bracket indicators (desktop futuristic HUD) */}
            <span className="pointer-events-none absolute -top-2 -left-2 z-30 h-6 w-6 rounded-tl-xl border-t-2 border-l-2 border-[#E50924]" aria-hidden="true" />
            <span className="pointer-events-none absolute -top-2 -right-2 z-30 h-6 w-6 rounded-tr-xl border-t-2 border-r-2 border-[#E50924]" aria-hidden="true" />
            <span className="pointer-events-none absolute -bottom-2 -left-2 z-30 h-6 w-6 rounded-bl-xl border-b-2 border-l-2 border-[#E50924]" aria-hidden="true" />
            <span className="pointer-events-none absolute -bottom-2 -right-2 z-30 h-6 w-6 rounded-br-xl border-b-2 border-r-2 border-[#E50924]" aria-hidden="true" />

            {/* Floating integrated metadata pill — Left side */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
              className="liquid-glass absolute top-[24%] -left-5 z-30 hidden rounded-2xl border border-[#E50924]/35 px-4 py-3 shadow-[0_14px_34px_rgba(0,0,0,0.65)] sm:block xl:-left-10"
            >
              <div className="type-meta font-mono uppercase tracking-[0.16em] text-[#E50924]">
                ROLE
              </div>
              <div className="mt-0.5 font-[var(--font-display)] text-sm font-semibold text-[#F5F5F5]">
                WEB DEVELOPER
              </div>
            </motion.div>

            {/* Floating integrated metadata pill — Right side */}
            <motion.div
              animate={{ y: [0, 7, 0] }}
              transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
              className="liquid-glass absolute right-2 bottom-[20%] z-30 hidden rounded-2xl border border-white/18 px-4 py-3 shadow-[0_14px_34px_rgba(0,0,0,0.65)] sm:block xl:-right-8"
            >
              <div className="type-meta font-mono uppercase tracking-[0.16em] text-[#A1A1A1]">
                PROGRAM
              </div>
              <div className="mt-0.5 font-[var(--font-display)] text-sm font-semibold text-[#F5F5F5]">
                DIGITAL BUSINESS
              </div>
            </motion.div>

            {/* Personal Signature Identity Label — aligned horizontally with ROLE badge */}
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute bottom-[4.65rem] left-4 z-30 rounded-xl border border-white/12 bg-[#0a0a0c]/52 px-4 py-2.5 shadow-[0_10px_28px_rgba(0,0,0,0.62)] backdrop-blur-md sm:bottom-[5.1rem] sm:-left-5 xl:-left-10"
            >
              <div className="mb-1.5 h-[2px] w-10 bg-gradient-to-r from-[#E50924] to-transparent shadow-[0_0_8px_rgba(229,9,36,0.75)]" />
              <div className="font-[var(--font-display)] text-lg font-extrabold uppercase leading-none tracking-[0.06em] sm:text-[1.4rem]">
                <span className="text-[#F5F5F5] drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)]">
                  I AM{' '}
                </span>
                <span className="text-[#E50924] drop-shadow-[0_0_16px_rgba(229,9,36,0.55)]">
                  DILA
                </span>
              </div>
            </motion.div>

            {/* Main Liquid Glass Portrait Frame */}
            <div className="liquid-glass crimson-rim relative flex aspect-[5/6] w-full flex-col overflow-hidden rounded-[2.2rem] shadow-[0_34px_96px_rgba(0,0,0,0.82),0_0_62px_rgba(229,9,36,0.26)]">
              {/* Soft dark crimson depth glow behind portrait */}
              <div
                className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_50%_46%,rgba(229,9,36,0.38)_0%,rgba(168,0,22,0.16)_44%,rgba(10,10,12,0.94)_78%)]"
                aria-hidden="true"
              />

              {/* Delicate abstract spider web pattern strictly behind portrait */}
              <FrameWebBackplate />

              {/* Concentric translucent crimson orbit ring inside frame behind shoulders */}
              <div
                className="pointer-events-none absolute top-[18%] left-1/2 z-[1] h-[68%] w-[82%] -translate-x-1/2 rounded-full border border-[#E50924]/30 shadow-[inset_0_0_52px_rgba(229,9,36,0.22)]"
                aria-hidden="true"
              />

              {/* Animated red scanning line strictly BEHIND portrait silhouette (never over face) */}
              <div
                className="portrait-scanline pointer-events-none absolute inset-x-0 top-10 z-[2] h-20 bg-gradient-to-b from-transparent via-[#E50924]/28 to-transparent"
                aria-hidden="true"
              />

              {/* Subtle liquid glass top edge reflection */}
              <div
                className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-32 bg-gradient-to-b from-white/[0.1] via-white/[0.02] to-transparent"
                aria-hidden="true"
              />

              {/* Decorative side technical ticks */}
              <div className="pointer-events-none absolute top-[28%] bottom-[22%] left-3 z-[3] flex flex-col justify-between opacity-50" aria-hidden="true">
                {Array.from({ length: 7 }).map((_, i) => (
                  <span key={i} className={`h-px bg-[#E50924] ${i % 3 === 0 ? 'w-4' : 'w-2'}`} />
                ))}
              </div>
              <div className="pointer-events-none absolute top-[28%] bottom-[22%] right-3 z-[3] flex flex-col items-end justify-between opacity-50" aria-hidden="true">
                {Array.from({ length: 7 }).map((_, i) => (
                  <span key={i} className={`h-px bg-white/70 ${i % 3 === 0 ? 'w-4' : 'w-2'}`} />
                ))}
              </div>

              {/* Top Integrated HUD Header */}
              <div className="relative z-20 flex shrink-0 items-center justify-between border-b border-white/12 bg-[#0b0b0d]/65 px-5 py-3.5 font-mono backdrop-blur-md">
                <span className="type-meta flex items-center gap-2 font-semibold uppercase tracking-[0.16em] text-[#F5F5F5]">
                  <span className="h-2 w-2 rounded-full bg-[#E50924] shadow-[0_0_10px_#E50924]" />
                  PROFILE // 001
                </span>
                <span className="type-meta uppercase tracking-[0.14em] text-[#A1A1A1]">
                  WEB • 2026
                </span>
              </div>

              {/* Actual Profile Photo — untouched identity, dominant, clear face */}
              <div className="relative z-10 flex min-h-0 flex-1 items-end justify-center overflow-hidden px-2 pt-2">
                <img
                  src={PROFILE.profileImagePath}
                  alt="Foto formal Nurul Fadila"
                  onLoad={() => setImgStatus('loaded')}
                  onError={() => setImgStatus('missing')}
                  className={`h-full w-full object-contain object-bottom transition-opacity duration-500 ${
                    imgStatus === 'loaded' ? 'opacity-100' : 'pointer-events-none absolute opacity-0'
                  }`}
                  style={{
                    filter:
                      'drop-shadow(0 0 24px rgba(229, 9, 36, 0.45)) drop-shadow(0 12px 30px rgba(0, 0, 0, 0.58))',
                  }}
                />

                {imgStatus !== 'loaded' && (
                  <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center">
                    <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-full border border-[#E50924]/45 bg-[#E50924]/15">
                      <span className="font-[var(--font-display)] text-3xl font-bold text-white">
                        NF
                      </span>
                    </div>
                    <div className="type-meta inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1 font-mono text-[#A1A1A1]">
                      <ImagePlus className="h-4 w-4" />
                      Portrait Slot
                    </div>
                  </div>
                )}
              </div>

              {/* Soft lower fade strictly at bottom edge of blazer */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-14 z-[15] h-16 bg-gradient-to-t from-[#0b0b0d] via-[#0b0b0d]/55 to-transparent"
                aria-hidden="true"
              />

              {/* Bottom Integrated HUD Caption Bar */}
              <div className="relative z-20 flex shrink-0 items-center justify-between border-t border-white/12 bg-[#0a0a0c]/85 px-5 py-4 backdrop-blur-md">
                <div>
                  <div className="font-[var(--font-display)] text-sm font-bold uppercase tracking-[0.14em] text-[#F5F5F5]">
                    NURUL FADILA
                  </div>
                  <div className="type-meta mt-0.5 font-mono text-[#A1A1A1] sm:hidden">
                    WEB DEVELOPER • DIGITAL BUSINESS
                  </div>
                </div>
                <span className="type-meta inline-flex items-center gap-2 font-mono font-semibold uppercase tracking-[0.14em] text-[#E50924]">
                  <span className="h-2 w-2 rounded-full bg-[#E50924] shadow-[0_0_10px_#E50924]" />
                  ONLINE STATUS
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
