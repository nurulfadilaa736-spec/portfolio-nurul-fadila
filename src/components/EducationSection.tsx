import { motion } from 'framer-motion'
import { BookOpen, Calendar, GraduationCap } from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import { SectionHeading } from './SectionHeading'
import { TiltCard } from './TiltCard'

export function EducationSection() {
  return (
    <section id="education" className="relative py-24 sm:py-28 lg:py-32">
      <div className="page-shell">
        <SectionHeading
          eyebrow="05 // Academic Path"
          title="Educa"
          highlight="tion"
          subtitle="Latar belakang pendidikan tinggi yang sedang saya tempuh."
        />

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <TiltCard
            maxTilt={3}
            className="liquid-glass crimson-rim rounded-[2.2rem] p-9 sm:p-12 lg:p-14"
          >
            <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
              <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl border border-[#E50924]/50 bg-gradient-to-br from-[#E50924]/28 to-[#121212] text-[#F5F5F5] shadow-[0_0_36px_rgba(229,9,36,0.3)]">
                  <GraduationCap className="h-10 w-10 text-[#E50924]" />
                </div>

                <div>
                  <span className="type-meta inline-flex items-center gap-2 rounded-full border border-[#E50924]/45 bg-[#E50924]/16 px-4 py-1.5 font-mono uppercase tracking-[0.18em] text-[#F5F5F5]">
                    <span className="h-2 w-2 rounded-full bg-[#E50924]" />
                    Mahasiswa Aktif
                  </span>

                  <h3 className="mt-4 font-[var(--font-display)] text-3xl font-bold tracking-[-0.025em] text-[#F5F5F5] sm:text-4xl lg:text-5xl">
                    {PROFILE.education.university}
                  </h3>

                  <p className="type-subheading mt-2.5 flex items-center gap-2.5 font-medium text-[#A1A1A1]">
                    <BookOpen className="h-5 w-5 shrink-0 text-[#E50924]" />
                    {PROFILE.education.program}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3.5 md:flex-col md:items-end">
                <div className="liquid-glass-subtle inline-flex items-center gap-2.5 rounded-2xl px-6 py-3.5 font-mono text-[15px] text-[#F5F5F5]">
                  <Calendar className="h-4 w-4 text-[#E50924]" />
                  <span>{PROFILE.education.period}</span>
                </div>
                <div className="inline-flex items-center rounded-2xl border border-[#E50924]/55 bg-[#E50924]/20 px-6 py-3.5 font-[var(--font-display)] text-[15px] font-bold uppercase tracking-[0.14em] text-white shadow-[0_0_26px_rgba(229,9,36,0.22)]">
                  {PROFILE.education.semester}
                </div>
              </div>
            </div>
          </TiltCard>
        </motion.div>
      </div>
    </section>
  )
}
