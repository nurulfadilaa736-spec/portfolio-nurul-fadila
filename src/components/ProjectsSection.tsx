import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Info, Layers3, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { PROJECTS, type ProjectItem } from '../data/portfolio'
import { ProjectVisual } from './ProjectVisual'
import { SectionHeading } from './SectionHeading'
import { TiltCard } from './TiltCard'

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)

  useEffect(() => {
    if (!selectedProject) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedProject])

  return (
    <section id="projects" className="relative py-24 sm:py-28 lg:py-32">
      <div className="page-shell">
        <SectionHeading
          eyebrow="03 // Selected Works"
          title="My"
          highlight="Projects"
          subtitle="Daftar proyek portofolio saya. Visual kartu merupakan ilustrasi konseptual placeholder hingga screenshot aplikasi asli dilampirkan."
        />

        {/* Wide showcase grid: 2 columns laptop, 3 columns ultrawide */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: (idx % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <TiltCard
                maxTilt={4}
                className="liquid-glass liquid-glass-hover group flex h-full flex-col rounded-[1.9rem]"
              >
                <ProjectVisual type={project.visualType} accent={project.accent} />

                <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="type-meta font-mono uppercase tracking-[0.18em] text-[#E50924]">
                        {project.category}
                      </span>
                      <span className="font-[var(--font-display)] text-2xl font-bold text-white/25 transition-colors group-hover:text-[#E50924]/75">
                        0{idx + 1}
                      </span>
                    </div>

                    {/* Large Card Heading: 26–32px desktop */}
                    <h3 className="type-card-title mt-3 font-[var(--font-display)] font-bold text-[#F5F5F5]">
                      {project.title}
                    </h3>

                    <p className="type-body mt-3 text-[#A1A1A1]">
                      {project.shortDescription}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-2">
                      {project.knownTech.length > 0 ? (
                        project.knownTech.map((tech) => (
                          <span
                            key={tech}
                            className="type-meta rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1 font-mono text-[#F5F5F5]"
                          >
                            {tech}
                          </span>
                        ))
                      ) : (
                        <span className="type-meta inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[#A1A1A1]">
                          <Layers3 className="h-3.5 w-3.5 text-[#E50924]" />
                          Tech stack menyusul
                        </span>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="mt-7 flex w-full items-center justify-between rounded-2xl border border-[#E50924]/40 bg-[#E50924]/14 px-5 py-4 font-[var(--font-display)] text-[15px] font-semibold tracking-wide text-[#F5F5F5] transition-all hover:border-[#E50924] hover:bg-[#E50924] hover:text-white hover:shadow-[0_0_28px_rgba(229,9,36,0.4)]"
                  >
                    <span>Lihat Detail Proyek</span>
                    <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Liquid Glass Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#040404]/85 p-4 backdrop-blur-lg"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="liquid-glass crimson-rim relative w-full max-w-2xl overflow-hidden rounded-[2rem] shadow-[0_32px_96px_rgba(0,0,0,0.85)]"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#080808]/75 text-[#F5F5F5] backdrop-blur-md transition hover:border-[#E50924] hover:bg-[#E50924]"
                aria-label="Tutup detail proyek"
              >
                <X className="h-5 w-5" />
              </button>

              <ProjectVisual type={selectedProject.visualType} accent={selectedProject.accent} />

              <div className="p-7 sm:p-9">
                <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#E50924]">
                  {selectedProject.category}
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-2 font-[var(--font-display)] text-2xl font-bold text-[#F5F5F5] sm:text-3xl"
                >
                  {selectedProject.title}
                </h3>

                <p className="mt-4 text-base leading-relaxed text-[#F5F5F5]/85 sm:text-lg">
                  {selectedProject.shortDescription}
                </p>

                <div className="mt-6 flex items-start gap-3.5 rounded-2xl border border-[#E50924]/30 bg-[#E50924]/10 p-4 text-sm leading-relaxed text-[#F5F5F5]/90 sm:text-base">
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#E50924]" />
                  <span>{selectedProject.detailNote}</span>
                </div>

                <div className="mt-7 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="rounded-full border border-[#E50924]/60 bg-[#E50924] px-7 py-3 font-[var(--font-display)] text-sm font-semibold text-white transition hover:bg-[#A80016]"
                  >
                    Tutup
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
