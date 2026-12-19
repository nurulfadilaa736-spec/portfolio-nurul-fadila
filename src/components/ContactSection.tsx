import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Check,
  Copy,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
} from 'lucide-react'
import { useState } from 'react'
import { CONTACTS, type ContactItem } from '../data/portfolio'
import { SectionHeading } from './SectionHeading'
import { TiltCard } from './TiltCard'

function renderContactIcon(id: ContactItem['id']) {
  const cls = 'h-6 w-6'
  switch (id) {
    case 'email':
      return <Mail className={cls} />
    case 'whatsapp':
      return <MessageCircle className={cls} />
    case 'instagram':
      return <Instagram className={cls} />
    case 'linkedin':
      return <Linkedin className={cls} />
  }
}

export function ContactSection() {
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const handleCopy = async (item: ContactItem) => {
    try {
      await navigator.clipboard.writeText(item.copyValue)
      setCopiedId(item.id)
      window.setTimeout(() => setCopiedId((prev) => (prev === item.id ? null : prev)), 2200)
    } catch {
      // Fallback silent
    }
  }

  return (
    <section id="contact" className="relative pt-24 pb-28 sm:pt-28 lg:pt-32">
      <div className="page-shell">
        <SectionHeading
          eyebrow="07 // Connect"
          title="Get In"
          highlight="Touch"
          subtitle="Tertarik berkolaborasi, berdiskusi, atau terhubung? Silakan hubungi saya melalui kanal berikut."
          align="center"
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CONTACTS.map((item, idx) => {
            const isCopied = copiedId === item.id
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <TiltCard
                  maxTilt={5}
                  className="liquid-glass liquid-glass-hover group flex h-full flex-col justify-between rounded-3xl p-7"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#E50924]/40 bg-[#E50924]/16 text-[#E50924] transition-all duration-300 group-hover:bg-[#E50924] group-hover:text-white group-hover:shadow-[0_0_26px_rgba(229,9,36,0.42)]">
                        {renderContactIcon(item.id)}
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(item)}
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.05] text-[#F5F5F5] transition hover:border-[#E50924] hover:text-[#E50924]"
                        aria-label={`Salin ${item.label}`}
                        title={isCopied ? 'Disalin!' : `Salin ${item.label}`}
                      >
                        {isCopied ? (
                          <Check className="h-4 w-4 text-emerald-400" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </button>
                    </div>

                    <div className="type-meta mt-6 font-mono uppercase tracking-[0.2em] text-[#E50924]">
                      {item.label}
                    </div>
                    <div className="mt-2 break-all text-lg font-semibold text-[#F5F5F5]">
                      {item.value}
                    </div>
                  </div>

                  <a
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className="mt-7 inline-flex w-full items-center justify-between rounded-2xl border border-white/15 bg-white/[0.06] px-5 py-3.5 font-[var(--font-display)] text-sm font-semibold uppercase tracking-[0.06em] text-[#F5F5F5] transition hover:border-[#E50924] hover:bg-[#E50924] hover:text-white"
                  >
                    <span>{isCopied ? 'Berhasil Disalin' : item.actionLabel}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </TiltCard>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
