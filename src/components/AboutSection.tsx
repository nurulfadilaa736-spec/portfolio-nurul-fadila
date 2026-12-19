import { motion } from 'framer-motion'
import { Cpu, GraduationCap, Layers, Sparkles } from 'lucide-react'
import { useRef } from 'react'
import { PROFILE } from '../data/portfolio'
import { AboutSpiderAtmosphere } from './AboutSpiderAtmosphere'
import { SectionHeading } from './SectionHeading'
import { TiltCard } from './TiltCard'

const INTEREST_PILLARS = [
  {
    icon: Cpu,
    title: 'Web Development',
    desc: 'Membangun website modern, responsif, dan terstruktur dengan antarmuka interaktif.',
  },
  {
    icon: Layers,
    title: 'UI/UX Design',
    desc: 'Merancang pengalaman visual yang tegas, jernih, dan nyaman digunakan.',
  },
  {
    icon: Sparkles,
    title: 'Teknologi Digital',
    desc: 'Mengeksplorasi teknologi baru untuk mengubah ide menjadi solusi digital yang bermanfaat.',
  },
]

export function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null)

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative overflow-x-clip py-24 sm:py-28 lg:py-32"
    >
      <AboutSpiderAtmosphere sectionRef={sectionRef} />
      <div className="page-shell relative z-10">
        <SectionHeading
          eyebrow="01 // Identity"
          title="About"
          highlight="Me"
          subtitle="Menggabungkan perspektif Bisnis Digital dengan pengembangan web dan eksplorasi desain antarmuka modern."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Narrative Liquid Glass Card */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <TiltCard
              maxTilt={3}
              className="liquid-glass crimson-rim h-full rounded-[2rem] p-8 sm:p-11 lg:p-12"
            >
              <div className="type-meta mb-7 flex items-center justify-between border-b border-white/12 pb-4 font-mono uppercase tracking-[0.2em] text-[#A1A1A1]">
                <span className="flex items-center gap-2.5 text-[#F5F5F5]">
                  <span className="h-2 w-2 rounded-full bg-[#E50924] shadow-[0_0_10px_#E50924]" />
                  {PROFILE.fullName} ({PROFILE.nickname})
                </span>
                <span>EST. 2024</span>
              </div>

              <div className="type-body space-y-6 text-[#F5F5F5]/92">
                {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-11 grid grid-cols-2 gap-6 border-t border-white/12 pt-8 sm:grid-cols-4">
                {[
                  { label: 'Nama', value: PROFILE.fullName },
                  { label: 'Panggilan', value: PROFILE.nickname },
                  { label: 'Program Studi', value: PROFILE.education.program },
                  { label: 'Semester', value: PROFILE.education.semester },
                ].map((meta) => (
                  <div key={meta.label}>
                    <div className="type-meta font-mono uppercase tracking-[0.14em] text-[#E50924]">
                      {meta.label}
                    </div>
                    <div className="mt-1.5 text-base font-semibold text-[#F5F5F5] sm:text-lg">
                      {meta.value}
                    </div>
                  </div>
                ))}
              </div>
            </TiltCard>
          </motion.div>

          {/* Right Focus Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-5 lg:col-span-5"
          >
            {INTEREST_PILLARS.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className="liquid-glass liquid-glass-hover flex items-start gap-5 rounded-3xl p-6 sm:p-7"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#E50924]/35 bg-[#E50924]/14 text-[#E50924] shadow-[0_0_24px_rgba(229,9,36,0.2)]">
                    <Icon className="h-7 w-7" />
                  </div>
                  <div>
                    <h3 className="type-card-title font-[var(--font-display)] font-bold text-[#F5F5F5]">
                      {item.title}
                    </h3>
                    <p className="type-body mt-2 text-[#A1A1A1]">
                      {item.desc}
                    </p>
                  </div>
                </div>
              )
            })}

            <div className="liquid-glass-subtle flex items-center gap-4 rounded-3xl border border-[#E50924]/35 bg-gradient-to-r from-[#E50924]/16 via-[#191919]/75 to-[#121212]/75 p-6">
              <GraduationCap className="h-7 w-7 shrink-0 text-[#E50924]" />
              <div className="type-body text-[#F5F5F5]/92">
                <strong className="font-semibold text-white">{PROFILE.education.university}</strong>
                <span className="text-[#A1A1A1]"> • {PROFILE.education.period}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
