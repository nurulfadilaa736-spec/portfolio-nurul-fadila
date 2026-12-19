import { AnimatePresence, motion } from 'framer-motion'
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Maximize2,
  RotateCw,
  ShieldCheck,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { CERTIFICATES, type CertificateItem } from '../data/portfolio'
import { SectionHeading } from './SectionHeading'

const CERT_FILTERS = ['Semua', 'AI & Data', 'Webinar Nasional', 'Keuangan'] as const

export function CertificatesSection() {
  const [filter, setFilter] = useState<(typeof CERT_FILTERS)[number]>('Semua')
  const [activeIndex, setActiveIndex] = useState(0)
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [viewMode, setViewMode] = useState<'preview' | 'pdf'>('preview')
  const [zoom, setZoom] = useState(1)
  const [rotation, setRotation] = useState(0)

  const trackRef = useRef<HTMLDivElement | null>(null)
  const dragState = useRef({
    isDown: false,
    startX: 0,
    scrollLeft: 0,
    moved: false,
  })

  const filteredCerts =
    filter === 'Semua'
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.category === filter)

  const selectedCert: CertificateItem | null =
    selectedIndex !== null ? CERTIFICATES[selectedIndex] ?? null : null

  const updateActiveFromScroll = useCallback(() => {
    const el = trackRef.current
    if (!el) return
    const cards = Array.from(el.querySelectorAll<HTMLElement>('[data-cert-card]'))
    if (cards.length === 0) return

    const containerLeft = el.getBoundingClientRect().left
    let closestIdx = 0
    let minDiff = Number.POSITIVE_INFINITY
    cards.forEach((card, i) => {
      const diff = Math.abs(card.getBoundingClientRect().left - containerLeft - 12)
      if (diff < minDiff) {
        minDiff = diff
        closestIdx = i
      }
    })
    setActiveIndex(closestIdx)
  }, [])

  useEffect(() => {
    setActiveIndex(0)
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: 'smooth' })
    }
  }, [filter])

  const scrollByCard = (direction: -1 | 1) => {
    const el = trackRef.current
    if (!el) return
    const card = el.querySelector<HTMLElement>('[data-cert-card]')
    const step = card ? card.offsetWidth + 28 : Math.max(360, el.clientWidth * 0.8)
    el.scrollBy({ left: direction * step, behavior: 'smooth' })
  }

  const scrollToIndex = (index: number) => {
    const el = trackRef.current
    if (!el) return
    const cards = el.querySelectorAll<HTMLElement>('[data-cert-card]')
    const target = cards[index]
    if (target) {
      el.scrollTo({ left: target.offsetLeft - 8, behavior: 'smooth' })
    }
  }

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return
    const el = trackRef.current
    if (!el) return
    dragState.current = {
      isDown: true,
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
      moved: false,
    }
  }

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.isDown || e.pointerType !== 'mouse') return
    const el = trackRef.current
    if (!el) return
    const delta = e.clientX - dragState.current.startX
    if (Math.abs(delta) > 6) {
      dragState.current.moved = true
    }
    el.scrollLeft = dragState.current.scrollLeft - delta
  }

  const onPointerUp = () => {
    dragState.current.isDown = false
    window.setTimeout(() => {
      dragState.current.moved = false
    }, 50)
  }

  const openModal = (certId: string) => {
    if (dragState.current.moved) return
    const globalIdx = CERTIFICATES.findIndex((c) => c.id === certId)
    if (globalIdx !== -1) {
      setSelectedIndex(globalIdx)
      setViewMode('preview')
      setZoom(1)
      setRotation(0)
    }
  }

  const stepModal = (dir: -1 | 1) => {
    setSelectedIndex((prev) => {
      if (prev === null) return null
      return (prev + dir + CERTIFICATES.length) % CERTIFICATES.length
    })
    setZoom(1)
    setRotation(0)
  }

  useEffect(() => {
    if (selectedIndex === null) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null)
      if (e.key === 'ArrowRight') stepModal(1)
      if (e.key === 'ArrowLeft') stepModal(-1)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedIndex])

  return (
    <section id="certificates" className="relative py-24 sm:py-28 lg:py-32">
      <div className="page-shell">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="04 // Verified Archive"
            title="My"
            highlight="Certificates"
            subtitle="Geser secara horizontal untuk melihat 8 sertifikat PDF asli dengan preview besar. Klik kartu mana saja untuk memperbesar atau membaca PDF langsung."
          />

          {/* Carousel Controls */}
          <div className="mb-14 flex items-center gap-3 self-start md:self-end">
            <span className="liquid-glass-subtle rounded-full px-4 py-2.5 font-mono text-sm font-semibold text-[#F5F5F5]">
              <span className="text-[#E50924]">
                {String(Math.min(activeIndex + 1, filteredCerts.length)).padStart(2, '0')}
              </span>{' '}
              / {String(filteredCerts.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              className="liquid-glass flex h-12 w-12 items-center justify-center rounded-full text-[#F5F5F5] transition hover:border-[#E50924]/70 hover:bg-[#E50924]/25 active:scale-95"
              aria-label="Sertifikat sebelumnya"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E50924]/70 bg-[#E50924] text-white shadow-[0_0_24px_rgba(229,9,36,0.35)] transition hover:bg-[#A80016] active:scale-95"
              aria-label="Sertifikat berikutnya"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="mb-8 flex flex-wrap gap-2.5">
          {CERT_FILTERS.map((item) => {
            const count =
              item === 'Semua'
                ? CERTIFICATES.length
                : CERTIFICATES.filter((c) => c.category === item).length
            const active = filter === item
            return (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={`rounded-full border px-5 py-2.5 font-[var(--font-accent)] text-sm font-medium transition-all ${
                  active
                    ? 'border-[#E50924]/70 bg-[#E50924]/22 text-white shadow-[0_0_22px_rgba(229,9,36,0.28)]'
                    : 'border-white/12 bg-white/[0.04] text-[#A1A1A1] hover:border-[#E50924]/45 hover:text-[#F5F5F5]'
                }`}
              >
                {item} <span className="opacity-70">({count})</span>
              </button>
            )
          })}
        </div>

        {/* Enlarged Horizontal Liquid Glass Carousel */}
        <div className="relative">
          <div
            className="pointer-events-none absolute top-0 right-0 bottom-6 z-10 hidden w-20 bg-gradient-to-l from-[#080808] to-transparent lg:block"
            aria-hidden="true"
          />

          <div
            ref={trackRef}
            onScroll={updateActiveFromScroll}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerLeave={onPointerUp}
            className="no-scrollbar flex snap-x snap-mandatory gap-7 overflow-x-auto pb-6 pt-2 cursor-grab active:cursor-grabbing"
          >
            {filteredCerts.map((cert, idx) => (
              <motion.article
                key={cert.id}
                data-cert-card
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: Math.min(idx * 0.05, 0.25) }}
                className="liquid-glass liquid-glass-hover group flex w-[88vw] shrink-0 snap-start flex-col justify-between rounded-[1.9rem] p-5 sm:w-[490px] md:w-[540px] sm:p-6"
              >
                <div>
                  {/* Larger Original PDF Preview */}
                  <button
                    type="button"
                    onClick={() => openModal(cert.id)}
                    className="relative block h-64 w-full overflow-hidden rounded-2xl border border-white/15 bg-white text-left focus:outline-none focus:ring-2 focus:ring-[#E50924] sm:h-76 md:h-80"
                    aria-label={`Perbesar sertifikat ${cert.title}`}
                  >
                    <img
                      src={cert.previewUrl}
                      alt={`Preview asli sertifikat ${cert.title} oleh ${cert.issuer}`}
                      draggable={false}
                      loading="lazy"
                      className={`h-full w-full select-none transition-transform duration-500 group-hover:scale-[1.03] ${
                        cert.orientation === 'portrait'
                          ? 'bg-[#191919] object-contain p-2'
                          : 'bg-white object-contain p-1'
                      }`}
                    />

                    {/* Subtle hover zoom CTA */}
                    <div className="absolute inset-0 flex items-center justify-center bg-[#080808]/60 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
                      <span className="inline-flex items-center gap-2 rounded-full border border-[#E50924]/70 bg-[#E50924]/90 px-5 py-2.5 font-[var(--font-display)] text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-[0_0_28px_rgba(229,9,36,0.5)]">
                        <Maximize2 className="h-4 w-4" />
                        Perbesar / Baca PDF
                      </span>
                    </div>

                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#080808]/80 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#F5F5F5] backdrop-blur-md">
                      <FileText className="h-3.5 w-3.5 text-[#E50924]" />
                      PDF Asli
                    </span>
                    <span className="absolute top-3 right-3 rounded-full border border-[#E50924]/40 bg-[#080808]/80 px-3 py-1 font-mono text-[11px] font-semibold text-[#F5F5F5] backdrop-blur-md">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </button>

                  {/* Certificate Details */}
                  <div className="mt-5 px-1">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                      <span className="uppercase tracking-[0.14em] text-[#E50924]">
                        {cert.category}
                      </span>
                      <span className="text-[#A1A1A1]">{cert.date}</span>
                    </div>

                    <h3 className="mt-2.5 line-clamp-2 font-[var(--font-display)] text-lg font-bold leading-snug tracking-[-0.015em] text-[#F5F5F5] transition-colors group-hover:text-white sm:text-xl">
                      {cert.title}
                    </h3>

                    <p className="mt-2 text-sm font-medium text-[#F5F5F5]/80 sm:text-base">
                      {cert.issuer}
                    </p>
                    {cert.credentialInfo && (
                      <p className="mt-1 truncate font-mono text-xs text-[#A1A1A1]">
                        {cert.credentialInfo}
                      </p>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-6 flex items-center gap-3 px-1">
                  <button
                    type="button"
                    onClick={() => openModal(cert.id)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-[#E50924]/45 bg-[#E50924]/16 px-4 py-3 font-[var(--font-display)] text-sm font-semibold text-[#F5F5F5] transition hover:border-[#E50924] hover:bg-[#E50924] hover:text-white"
                  >
                    <Eye className="h-4 w-4" />
                    Lihat Sertifikat
                  </button>

                  <a
                    href={cert.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.05] text-[#F5F5F5] transition hover:border-[#E50924] hover:bg-[#E50924]/20"
                    title="Buka PDF di tab baru"
                    aria-label={`Buka PDF ${cert.title} di tab baru`}
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Pagination indicators */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            {filteredCerts.map((cert, idx) => (
              <button
                key={cert.id}
                type="button"
                onClick={() => scrollToIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === activeIndex
                    ? 'w-10 bg-gradient-to-r from-[#E50924] to-[#ff4359] shadow-[0_0_12px_rgba(229,9,36,0.7)]'
                    : 'w-2 bg-white/25 hover:bg-white/50'
                }`}
                aria-label={`Loncat ke sertifikat ${idx + 1}: ${cert.title}`}
              />
            ))}
          </div>

          <p className="mt-4 text-center font-mono text-xs uppercase tracking-[0.18em] text-[#A1A1A1]">
            Geser dengan mouse • Sentuhan • Trackpad • Panah kiri / kanan
          </p>
        </div>
      </div>

      {/* Fullscreen Liquid Glass Certificate & PDF Modal Viewer */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#040404]/92 p-3 backdrop-blur-xl sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="liquid-glass crimson-rim flex max-h-[94vh] w-full max-w-6xl flex-col overflow-hidden rounded-[2rem] shadow-[0_36px_110px_rgba(0,0,0,0.88)]"
            >
              {/* Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 bg-[#0c0c0e]/90 px-5 py-4 sm:px-7">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-[0.16em]">
                    <span className="font-semibold text-[#E50924]">
                      {String((selectedIndex ?? 0) + 1).padStart(2, '0')} /{' '}
                      {String(CERTIFICATES.length).padStart(2, '0')}
                    </span>
                    <span className="text-white/25">•</span>
                    <span className="text-[#F5F5F5]/85">{selectedCert.issuer}</span>
                    <span className="hidden text-white/25 sm:inline">•</span>
                    <span className="hidden text-[#A1A1A1] sm:inline">{selectedCert.date}</span>
                  </div>
                  <h3
                    id="cert-modal-title"
                    className="mt-1 truncate font-[var(--font-display)] text-base font-bold text-[#F5F5F5] sm:text-lg"
                  >
                    {selectedCert.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="flex rounded-full border border-white/14 bg-white/[0.04] p-0.5">
                    <button
                      type="button"
                      onClick={() => setViewMode('preview')}
                      className={`rounded-full px-3.5 py-1.5 font-mono text-xs font-medium transition ${
                        viewMode === 'preview'
                          ? 'bg-[#E50924] text-white'
                          : 'text-[#A1A1A1] hover:text-white'
                      }`}
                    >
                      HD Preview
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('pdf')}
                      className={`rounded-full px-3.5 py-1.5 font-mono text-xs font-medium transition ${
                        viewMode === 'pdf'
                          ? 'bg-[#E50924] text-white'
                          : 'text-[#A1A1A1] hover:text-white'
                      }`}
                    >
                      PDF Viewer
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedIndex(null)}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/18 bg-white/[0.05] text-[#F5F5F5] transition hover:border-[#E50924] hover:bg-[#E50924]"
                    aria-label="Tutup viewer sertifikat"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Body */}
              <div className="relative flex-1 overflow-auto bg-[#080808] p-4 sm:p-6">
                {viewMode === 'preview' ? (
                  <div className="flex min-h-[55vh] items-center justify-center overflow-auto">
                    <img
                      src={selectedCert.previewUrl}
                      alt={selectedCert.title}
                      style={{
                        transform: `scale(${zoom}) rotate(${rotation}deg)`,
                        transformOrigin: 'center center',
                      }}
                      className="max-h-[68vh] w-auto rounded-xl bg-white shadow-[0_20px_60px_rgba(0,0,0,0.75)] transition-transform duration-200"
                    />
                  </div>
                ) : (
                  <div className="flex h-[68vh] w-full flex-col overflow-hidden rounded-2xl border border-white/15 bg-white">
                    <iframe
                      key={selectedCert.pdfUrl}
                      src={`${selectedCert.pdfUrl}#toolbar=1&view=FitH`}
                      title={`PDF Viewer - ${selectedCert.title}`}
                      className="h-full w-full bg-white"
                    />
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => stepModal(-1)}
                  className="fixed left-5 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#121212]/90 text-white backdrop-blur-md transition hover:border-[#E50924] hover:bg-[#E50924] lg:flex"
                  aria-label="Sertifikat sebelumnya"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => stepModal(1)}
                  className="fixed right-5 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#121212]/90 text-white backdrop-blur-md transition hover:border-[#E50924] hover:bg-[#E50924] lg:flex"
                  aria-label="Sertifikat berikutnya"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              {/* Footer Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/12 bg-[#0c0c0e]/90 px-5 py-3.5 sm:px-7">
                <div className="flex flex-wrap items-center gap-2">
                  {viewMode === 'preview' && (
                    <>
                      <button
                        type="button"
                        onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.25).toFixed(2)))}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-[#F5F5F5] transition hover:border-[#E50924]"
                        aria-label="Perkecil"
                      >
                        <ZoomOut className="h-4 w-4" />
                      </button>
                      <span className="min-w-[3.4rem] text-center font-mono text-xs font-semibold text-[#F5F5F5]">
                        {Math.round(zoom * 100)}%
                      </span>
                      <button
                        type="button"
                        onClick={() => setZoom((z) => Math.min(2.5, +(z + 0.25).toFixed(2)))}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-[#F5F5F5] transition hover:border-[#E50924]"
                        aria-label="Perbesar"
                      >
                        <ZoomIn className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setRotation((r) => (r + 90) % 360)}
                        className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 font-mono text-xs text-[#F5F5F5] transition hover:border-[#E50924]"
                      >
                        <RotateCw className="h-3.5 w-3.5" />
                        Putar
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() => stepModal(-1)}
                    className="inline-flex h-10 items-center rounded-xl border border-white/15 bg-white/[0.04] px-3 text-[#F5F5F5] lg:hidden"
                    aria-label="Sebelumnya"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepModal(1)}
                    className="inline-flex h-10 items-center rounded-xl border border-white/15 bg-white/[0.04] px-3 text-[#F5F5F5] lg:hidden"
                    aria-label="Berikutnya"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {selectedCert.verifyUrl && (
                    <a
                      href={selectedCert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/40 bg-emerald-500/14 px-3.5 py-2.5 font-mono text-xs font-medium text-emerald-200 transition hover:bg-emerald-500/24"
                    >
                      <ShieldCheck className="h-4 w-4" />
                      Verifikasi
                    </a>
                  )}
                  <a
                    href={selectedCert.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/18 bg-white/[0.05] px-3.5 py-2.5 font-mono text-xs font-medium text-[#F5F5F5] transition hover:border-[#E50924]"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Tab Baru
                  </a>
                  <a
                    href={selectedCert.pdfUrl}
                    download={selectedCert.originalFileName}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#E50924] bg-[#E50924] px-4 py-2.5 font-mono text-xs font-semibold text-white shadow-[0_0_20px_rgba(229,9,36,0.3)] transition hover:bg-[#A80016]"
                  >
                    <Download className="h-4 w-4" />
                    Unduh PDF
                  </a>
                </div>
              </div>

              {selectedCert.note && (
                <div className="border-t border-white/6 bg-[#080808] px-5 py-2.5 font-mono text-xs text-[#A1A1A1] sm:px-7">
                  Info: {selectedCert.note}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
