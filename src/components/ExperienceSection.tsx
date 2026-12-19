import { motion } from 'framer-motion'
import { Award, Presentation, Users } from 'lucide-react'
import { EXPERIENCES, type ExperienceItem } from '../data/portfolio'
import { SectionHeading } from './SectionHeading'

function renderExperienceIcon(iconKey: ExperienceItem['iconKey']) {
  const cls = 'h-6 w-6'
  switch (iconKey) {
    case 'hima':
      return <Users className={cls} />
    case 'seminar':
      return <Presentation className={cls} />
    case 'workshop':
      return <Award className={cls} />
  }
}

export function ExperienceSection() {
  return (
    <section id="experience" className="relative py-24 sm:py-28 lg:py-32">
      <div className="page-shell">
        <SectionHeading
          eyebrow="06 // Involvement"
          title="Organization &"
          highlight="Experience"
          subtitle="Pengalaman organisasi, kepanitiaan, dan kegiatan pengembangan diri di lingkungan akademik."
        />

        <div className="relative ml-2 sm:ml-6">
          {/* Glowing Crimson Vertical Timeline Rail */}
          <div
            className="absolute top-3 bottom-3 left-6 w-[2px] bg-gradient-to-b from-[#E50924] via-[#A80016] to-transparent shadow-[0_0_16px_rgba(229,9,36,0.65)] sm:left-7"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {EXPERIENCES.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -22 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex items-start gap-6 sm:gap-10"
              >
                {/* Glowing Liquid Glass Node */}
                <div className="relative z-10 mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#E50924]/75 bg-[#121212] text-[#E50924] shadow-[0_0_28px_rgba(229,9,36,0.45)] transition-transform duration-300 hover:scale-110 sm:h-15 sm:w-15">
                  {renderExperienceIcon(exp.iconKey)}
                </div>

                {/* Translucent Dark Card */}
                <div className="liquid-glass liquid-glass-hover group flex-1 rounded-3xl p-7 sm:p-9">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="type-meta rounded-full border border-[#E50924]/40 bg-[#E50924]/16 px-4 py-1.5 font-mono uppercase tracking-[0.16em] text-[#F5F5F5]">
                      {exp.type}
                    </span>
                    <span className="type-meta font-mono text-[#A1A1A1]">
                      EXP // 0{idx + 1}
                    </span>
                  </div>

                  <h3 className="type-card-title mt-4 font-[var(--font-display)] font-bold text-[#F5F5F5]">
                    {exp.title}
                  </h3>

                  <p className="type-body mt-3 max-w-3xl text-[#A1A1A1]">
                    {exp.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
