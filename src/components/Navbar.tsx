import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'

const NAV_ITEMS = [
  { id: 'home', label: 'HOME' },
  { id: 'about', label: 'ABOUT' },
  { id: 'skills', label: 'SKILLS' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'certificates', label: 'CERTIFICATES' },
  { id: 'education', label: 'EDUCATION' },
  { id: 'experience', label: 'EXPERIENCE' },
  { id: 'contact', label: 'CONTACT' },
]

export function Navbar() {
  const [activeId, setActiveId] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY
      setScrolled(scrollTop > 28)
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setProgress(docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id)
        }
      },
      {
        rootMargin: '-28% 0px -52% 0px',
        threshold: [0.1, 0.25, 0.5, 0.75],
      },
    )

    NAV_ITEMS.forEach((item) => {
      const el = document.getElementById(item.id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const scrollTo = (id: string) => {
    setMobileOpen(false)
    window.dispatchEvent(new CustomEvent('portfolio:manual-nav'))
    const target = document.getElementById(id)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4 lg:px-8 xl:px-12">
      <nav
        className={`mx-auto flex max-w-[1600px] items-center justify-between rounded-full border px-5 py-3 transition-all duration-300 sm:px-7 sm:py-3.5 ${
          scrolled
            ? 'liquid-glass border-[#E50924]/35 shadow-[0_16px_46px_rgba(0,0,0,0.68),0_0_26px_rgba(229,9,36,0.14)]'
            : 'liquid-glass-subtle border-[#E50924]/22'
        }`}
      >
        {/* Brand */}
        <button
          type="button"
          onClick={() => scrollTo('home')}
          className="group flex shrink-0 items-center gap-3.5 text-left"
          aria-label="Kembali ke atas"
        >
          <span className="relative flex h-11 w-11 items-center justify-center rounded-full border border-[#E50924]/50 bg-gradient-to-br from-[#E50924]/30 to-[#121212] font-[var(--font-display)] text-sm font-bold text-white shadow-[0_0_20px_rgba(229,9,36,0.3)] transition-transform duration-300 group-hover:scale-105">
            NF
          </span>
          <div className="leading-tight">
            <div className="font-[var(--font-display)] text-[15px] font-bold tracking-[0.06em] text-[#F5F5F5] sm:text-base">
              NURUL <span className="text-[#E50924]">FADILA</span>
            </div>
            <div className="font-mono text-[12px] uppercase tracking-[0.14em] text-[#A1A1A1]">
              Web Developer
            </div>
          </div>
        </button>

        {/* Wide Desktop Links (14–16px, generous spacing) */}
        <div className="hidden items-center gap-1.5 xl:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className={`relative rounded-full px-4 py-2.5 font-[var(--font-accent)] text-[15px] font-medium tracking-[0.04em] transition-colors ${
                  isActive ? 'text-white' : 'text-[#A1A1A1] hover:text-[#F5F5F5]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavGlass"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full border border-[#E50924]/55 bg-[#E50924]/22 shadow-[0_0_18px_rgba(229,9,36,0.28)]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            )
          })}
        </div>

        {/* Laptop 1024px–1279px links */}
        <div className="hidden items-center gap-1 lg:flex xl:hidden">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className={`relative rounded-full px-3 py-2 font-[var(--font-accent)] text-[14px] font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-[#A1A1A1] hover:text-[#F5F5F5]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavGlassCompact"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full border border-[#E50924]/55 bg-[#E50924]/22"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            )
          })}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[#F5F5F5] transition hover:border-[#E50924]/60 hover:text-[#E50924] lg:hidden"
          aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Crimson scroll progress seam */}
      <div className="mx-auto mt-1.5 h-[2px] max-w-[1540px] overflow-hidden rounded-full bg-white/[0.05]">
        <div
          className="h-full bg-gradient-to-r from-[#A80016] via-[#E50924] to-[#ff4359] shadow-[0_0_10px_#E50924] transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Mobile Glass Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="liquid-glass mx-auto mt-2.5 max-w-[1600px] overflow-hidden rounded-3xl border border-[#E50924]/30 p-3.5 lg:hidden"
          >
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollTo(item.id)}
                    className={`rounded-2xl border px-4 py-3.5 text-left font-[var(--font-accent)] text-sm font-semibold tracking-wide transition ${
                      isActive
                        ? 'border-[#E50924]/60 bg-[#E50924]/24 text-white shadow-[0_0_18px_rgba(229,9,36,0.22)]'
                        : 'border-white/10 bg-white/[0.03] text-[#A1A1A1] hover:border-white/25 hover:text-[#F5F5F5]'
                    }`}
                  >
                    {item.label}
                  </button>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
