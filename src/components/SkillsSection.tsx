import { motion } from 'framer-motion'
import {
  Atom,
  Bot,
  Braces,
  Code2,
  Database,
  Figma,
  Globe,
  Palette,
  PenTool,
  Server,
  Sparkles,
} from 'lucide-react'
import { useState } from 'react'
import { SKILLS, type SkillItem } from '../data/portfolio'
import { SectionHeading } from './SectionHeading'
import { TiltCard } from './TiltCard'

const CATEGORIES = ['All', 'Development', 'Database & Backend', 'Design & UI/UX', 'Modern Workflow'] as const

function renderSkillIcon(iconKey: SkillItem['iconKey']) {
  const cls = 'h-6 w-6'
  switch (iconKey) {
    case 'html':
      return <Code2 className={cls} />
    case 'css':
      return <Palette className={cls} />
    case 'js':
      return <Braces className={cls} />
    case 'php':
      return <Server className={cls} />
    case 'mysql':
      return <Database className={cls} />
    case 'react':
      return <Atom className={cls} />
    case 'nextjs':
      return <Globe className={cls} />
    case 'uiux':
      return <Sparkles className={cls} />
    case 'figma':
      return <Figma className={cls} />
    case 'canva':
      return <PenTool className={cls} />
    case 'ai':
      return <Bot className={cls} />
  }
}

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('All')

  const filtered =
    selectedCategory === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === selectedCategory)

  return (
    <section id="skills" className="relative py-24 sm:py-28 lg:py-32">
      <div className="page-shell">
        <SectionHeading
          eyebrow="02 // Capabilities"
          title="My"
          highlight="Skills"
          subtitle="Teknologi, perangkat desain, dan pendekatan modern yang saya gunakan dalam pengembangan digital."
        />

        {/* Category filter pills */}
        <div className="mb-10 flex flex-wrap gap-3">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full border px-5 py-2.5 font-[var(--font-accent)] text-[15px] font-medium transition-all ${
                  active
                    ? 'border-[#E50924]/75 bg-[#E50924]/24 text-white shadow-[0_0_24px_rgba(229,9,36,0.3)]'
                    : 'border-white/14 bg-white/[0.04] text-[#A1A1A1] hover:border-[#E50924]/45 hover:text-[#F5F5F5]'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>

        {/* Symmetrical centered-row Liquid Glass Skills layout (NO arbitrary percentages) */}
        <motion.div
          layout
          className="flex flex-wrap justify-center gap-6"
        >
          {filtered.map((skill, idx) => (
            <motion.div
              layout
              key={skill.name}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="w-full sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)] xl:w-[calc((100%-4.5rem)/4)]"
            >
              <TiltCard
                maxTilt={5}
                className="liquid-glass liquid-glass-hover group flex h-full flex-col justify-between rounded-3xl p-7"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#E50924]/35 bg-gradient-to-br from-[#E50924]/20 to-[#121212] text-[#F5F5F5] shadow-[0_0_24px_rgba(229,9,36,0.16)] transition-all duration-300 group-hover:border-[#E50924] group-hover:text-[#E50924] group-hover:shadow-[0_0_28px_rgba(229,9,36,0.38)]">
                      {renderSkillIcon(skill.iconKey)}
                    </div>
                    <span className="type-meta rounded-full border border-white/14 bg-white/[0.04] px-3 py-1 font-mono text-[#A1A1A1]">
                      {skill.category}
                    </span>
                  </div>

                  {/* Card heading: 26–32px desktop */}
                  <h3 className="type-card-title mt-6 font-[var(--font-display)] font-bold text-[#F5F5F5] transition-colors group-hover:text-white">
                    {skill.name}
                  </h3>

                  <p className="type-body mt-3 text-[#A1A1A1]">
                    {skill.note}
                  </p>
                </div>

                {/* Decorative luminous crimson line (non-numeric) */}
                <div className="mt-7 h-[2px] w-full overflow-hidden rounded-full bg-white/[0.08]">
                  <div className="h-full w-1/4 rounded-full bg-gradient-to-r from-[#E50924] to-[#A80016] transition-all duration-500 group-hover:w-full group-hover:shadow-[0_0_12px_#E50924]" />
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
