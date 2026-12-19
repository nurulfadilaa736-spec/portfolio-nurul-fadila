import { motion } from 'framer-motion'

interface SectionHeadingProps {
  eyebrow: string
  title: string
  highlight?: string
  subtitle?: string
  align?: 'left' | 'center'
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  subtitle,
  align = 'left',
}: SectionHeadingProps) {
  const isCenter = align === 'center'

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-14 lg:mb-16 ${isCenter ? 'mx-auto max-w-4xl text-center' : 'max-w-4xl text-left'}`}
    >
      <div
        className={`type-meta mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#E50924]/35 bg-[#E50924]/12 px-4 py-2 font-mono font-medium uppercase tracking-[0.22em] text-[#F5F5F5]/95 backdrop-blur-md ${
          isCenter ? 'mx-auto' : ''
        }`}
      >
        <span className="h-2 w-2 rounded-full bg-[#E50924] shadow-[0_0_12px_#E50924]" />
        {eyebrow}
      </div>

      {/* Desktop 56–72px responsive heading */}
      <h2 className="type-section-title font-[var(--font-display)] font-bold text-[#F5F5F5]">
        {title}{' '}
        {highlight && <span className="crimson-text">{highlight}</span>}
      </h2>

      {subtitle && (
        <p
          className={`type-subheading mt-5 max-w-3xl text-[#A1A1A1] ${
            isCenter ? 'mx-auto' : ''
          }`}
        >
          {subtitle}
        </p>
      )}

      <div
        className={`mt-7 h-[2px] w-36 bg-gradient-to-r from-[#E50924] via-[#A80016] to-transparent ${
          isCenter ? 'mx-auto w-48 bg-gradient-to-r from-transparent via-[#E50924] to-transparent' : ''
        }`}
      />
    </motion.div>
  )
}
