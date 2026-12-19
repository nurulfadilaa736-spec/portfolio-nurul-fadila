import {
  BarChart3,
  Coffee,
  FileText,
  Gamepad2,
  GraduationCap,
  ShoppingBag,
} from 'lucide-react'
import type { ProjectItem } from '../data/portfolio'

interface ProjectVisualProps {
  type: ProjectItem['visualType']
  accent: ProjectItem['accent']
}

/**
 * Abstract Liquid Glass Dark Red conceptual visual placeholder.
 * No fabricated screenshots or invented application UI claims.
 */
export function ProjectVisual({ type }: ProjectVisualProps) {
  const renderArtwork = () => {
    switch (type) {
      case 'school':
        return (
          <div className="relative flex items-center justify-center">
            <div className="absolute h-36 w-36 rounded-full bg-[#E50924]/25 blur-[42px]" />
            <div className="relative flex h-28 w-28 items-center justify-center rounded-3xl border border-white/15 bg-white/[0.04] shadow-[0_18px_40px_rgba(0,0,0,0.55)] backdrop-blur-xl">
              <div className="absolute -inset-3 rounded-[2rem] border border-[#E50924]/25" />
              <GraduationCap className="h-12 w-12 text-[#F5F5F5]" />
            </div>
          </div>
        )
      case 'dpdf':
        return (
          <div className="relative flex items-center justify-center">
            <div className="absolute h-36 w-36 rounded-full bg-[#E50924]/25 blur-[42px]" />
            <div className="relative flex items-center">
              <div className="h-28 w-20 -rotate-6 rounded-2xl border border-[#E50924]/30 bg-[#E50924]/10 backdrop-blur-lg" />
              <div className="-ml-10 flex h-28 w-24 rotate-3 flex-col items-center justify-center rounded-2xl border border-white/18 bg-white/[0.06] shadow-[0_18px_40px_rgba(0,0,0,0.55)] backdrop-blur-xl">
                <FileText className="h-11 w-11 text-[#F5F5F5]" />
                <span className="mt-1.5 font-mono text-[12px] tracking-[0.16em] text-[#E50924]">
                  .PDF
                </span>
              </div>
            </div>
          </div>
        )
      case 'eternalis':
        return (
          <div className="relative flex items-center justify-center">
            <div className="absolute h-40 w-40 rounded-full bg-[#E50924]/28 blur-[46px]" />
            <div className="relative flex h-32 w-32 items-center justify-center">
              <div className="absolute inset-0 rotate-45 rounded-3xl border border-[#E50924]/40 bg-[#E50924]/8 backdrop-blur-md" />
              <div className="absolute inset-3.5 rotate-12 rounded-2xl border border-white/16 bg-white/[0.05] backdrop-blur-xl" />
              <Gamepad2 className="relative z-10 h-12 w-12 text-[#F5F5F5] drop-shadow-[0_0_16px_rgba(229,9,36,0.65)]" />
            </div>
          </div>
        )
      case 'mart':
        return (
          <div className="relative flex items-center justify-center">
            <div className="absolute h-36 w-36 rounded-full bg-[#E50924]/24 blur-[42px]" />
            <div className="relative flex flex-col items-center rounded-3xl border border-white/16 bg-white/[0.05] px-8 py-6 shadow-[0_18px_40px_rgba(0,0,0,0.55)] backdrop-blur-xl">
              <ShoppingBag className="h-12 w-12 text-[#F5F5F5]" />
              <div className="mt-3 flex gap-1.5">
                <span className="h-1.5 w-7 rounded-full bg-[#E50924]" />
                <span className="h-1.5 w-3 rounded-full bg-white/35" />
              </div>
            </div>
          </div>
        )
      case 'cafe':
        return (
          <div className="relative flex items-center justify-center">
            <div className="absolute h-36 w-36 rounded-full bg-[#E50924]/26 blur-[42px]" />
            <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-[#E50924]/40 bg-gradient-to-br from-[#E50924]/18 via-white/[0.04] to-transparent shadow-[0_18px_40px_rgba(0,0,0,0.55)] backdrop-blur-xl">
              <div className="absolute -inset-3 rounded-full border border-dashed border-white/20" />
              <Coffee className="h-12 w-12 text-[#F5F5F5]" />
            </div>
          </div>
        )
      case 'stock':
        return (
          <div className="relative flex items-center justify-center">
            <div className="absolute h-36 w-36 rounded-full bg-[#E50924]/24 blur-[42px]" />
            <div className="relative flex items-end gap-2.5 rounded-3xl border border-white/15 bg-white/[0.05] px-6 py-5 shadow-[0_18px_40px_rgba(0,0,0,0.55)] backdrop-blur-xl">
              <span className="h-8 w-3.5 rounded-t-md bg-white/25" />
              <span className="h-14 w-3.5 rounded-t-md bg-gradient-to-t from-[#A80016] to-[#E50924]" />
              <span className="h-10 w-3.5 rounded-t-md bg-white/35" />
              <span className="h-18 w-3.5 rounded-t-md bg-gradient-to-t from-[#E50924] to-[#ff4d63]" />
              <BarChart3 className="ml-2 h-9 w-9 self-start text-[#F5F5F5]" />
            </div>
          </div>
        )
    }
  }

  return (
    <div className="relative flex h-56 w-full items-center justify-center overflow-hidden rounded-t-[1.75rem] border-b border-white/10 bg-[radial-gradient(ellipse_at_50%_40%,rgba(229,9,36,0.16),rgba(16,16,18,0.92)_68%,#0b0b0c_100%)] sm:h-60">
      {/* Ultra-thin abstract web rings inside visual card */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-20"
        aria-hidden="true"
      >
        <div className="h-44 w-44 rounded-full border border-white/20" />
        <div className="absolute h-64 w-64 rounded-full border border-[#E50924]/30" />
        <div className="absolute h-px w-full rotate-12 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
        <div className="absolute h-px w-full -rotate-12 bg-gradient-to-r from-transparent via-[#E50924]/35 to-transparent" />
      </div>

      {/* Specular top glass sheen */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/[0.08] to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 transition-transform duration-500 group-hover:scale-105">
        {renderArtwork()}
      </div>

      {/* Honest placeholder label */}
      <span className="absolute bottom-3.5 left-4 rounded-full border border-white/15 bg-[#080808]/75 px-3.5 py-1 font-mono text-[12px] uppercase tracking-[0.14em] text-[#A1A1A1] backdrop-blur-md">
        Conceptual Visual
      </span>
    </div>
  )
}
