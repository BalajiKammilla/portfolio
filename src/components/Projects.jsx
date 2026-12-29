import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Github,
  Lock,
  Sparkles,
  X,
} from 'lucide-react'
import { projects } from '../data/portfolioData'
import SectionHeader from './SectionHeader'

const filters = ['All', 'FinTech Backend', 'Automation']

function ArchitectureFlow({ nodes }) {
  return (
    <div className="rounded-2xl border border-purple-400/15 bg-[#040308]/85 p-4 sm:p-5">
      <p className="mb-3 font-mono text-[10px] tracking-[0.18em] text-zinc-500 uppercase">
        Simplified System Flow
      </p>
      <div className="flex flex-col items-stretch gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        {nodes.map((node, idx) => {
          const isFuchsia = node.color === 'cyan'
          return (
            <div key={node.label} className="flex flex-1 items-center gap-2">
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.08, duration: 0.35 }}
                className={`flex-1 rounded-xl border px-3 py-2.5 text-center ${
                  isFuchsia
                    ? 'border-fuchsia-400/25 bg-fuchsia-500/[0.08]'
                    : 'border-purple-400/25 bg-purple-500/[0.08]'
                }`}
              >
                <p className="text-[11px] font-semibold leading-tight text-white">
                  {node.label}
                </p>
                <p
                  className={`mt-1 font-mono text-[10px] ${
                    isFuchsia ? 'text-fuchsia-300/90' : 'text-purple-300/90'
                  }`}
                >
                  {node.sub}
                </p>
              </motion.div>
              {idx < nodes.length - 1 && (
                <ArrowRight className="hidden h-3.5 w-3.5 shrink-0 text-purple-400/60 sm:block" />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [selected, setSelected] = useState(null)

  const filtered =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.category === activeFilter)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setSelected(null)
    }
    if (selected) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', onKey)
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [selected])

  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeader
          eyebrow="Featured Work"
          title="Systems crafted for"
          highlight="clarity & impact."
          description="Select any card to explore the context, architecture flow, and engineering highlights."
        />

        {/* Animated Filter Tabs */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="inline-flex self-start rounded-2xl border border-purple-400/18 bg-white/[0.025] p-1 backdrop-blur-md"
        >
          {filters.map((f) => {
            const isActive = activeFilter === f
            return (
              <button
                key={f}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(f)}
                className={`relative rounded-xl px-4 py-2 text-xs font-medium transition ${
                  isActive ? 'text-white' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    className="absolute inset-0 z-0 rounded-xl bg-gradient-to-r from-violet-600 via-purple-500 to-fuchsia-500 shadow-[0_6px_22px_-6px_rgba(168,85,247,0.85)]"
                  />
                )}
                <span className="relative z-10">{f}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Cards Grid */}
      <motion.div
        layout
        className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project, idx) => {
            const isFuchsia = project.accent === 'cyan'
            return (
              <motion.article
                key={project.id}
                layout
                role="button"
                tabIndex={0}
                aria-label={`Open case study for ${project.title}`}
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -8 }}
                onClick={() => setSelected(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setSelected(project)
                  }
                }}
                className="glass-panel glass-panel-hover group flex cursor-pointer flex-col justify-between rounded-3xl p-6 focus-visible:ring-2 focus-visible:ring-purple-400/70 focus-visible:outline-none"
              >
                <div>
                  {/* Top Bar */}
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium ${
                        isFuchsia
                          ? 'border-fuchsia-400/25 bg-fuchsia-500/12 text-fuchsia-200'
                          : 'border-purple-400/25 bg-purple-500/12 text-purple-200'
                      }`}
                    >
                      <Sparkles className="h-3 w-3" />
                      {project.category}
                    </span>
                    <span className="font-mono text-[11px] text-zinc-500">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="mt-5 font-display text-xl font-bold text-white transition-colors group-hover:text-purple-200">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-fuchsia-300/85">
                    {project.subtitle}
                  </p>

                  {/* Short Description */}
                  <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                    {project.shortDescription}
                  </p>

                  {/* Tech Chips */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 5).map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-zinc-300"
                      >
                        {t}
                      </span>
                    ))}
                    {project.tech.length > 5 && (
                      <span className="rounded-md px-1.5 py-0.5 font-mono text-[10px] text-zinc-500">
                        +{project.tech.length - 5}
                      </span>
                    )}
                  </div>
                </div>

                {/* Footer Action */}
                <div className="mt-7 flex items-center justify-between border-t border-white/[0.08] pt-4">
                  <span className="text-xs font-medium text-zinc-400">
                    {project.period}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-purple-300 transition-transform group-hover:translate-x-0.5 group-hover:text-fuchsia-200">
                    Case Study
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </motion.article>
            )
          })}
        </AnimatePresence>
      </motion.div>

      {/* Interactive Case Study Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#030207]/85 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="case-study-title"
              initial={{ opacity: 0, y: 28, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 320, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-purple-400/25 p-6 shadow-[0_32px_90px_-20px_rgba(124,58,237,0.45)] sm:p-8"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close case study"
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-zinc-300 transition hover:border-purple-400/45 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="pr-10">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-400/25 bg-purple-500/12 px-3 py-1 text-[11px] font-medium text-purple-200">
                  {selected.category} • {selected.organization}
                </span>
                <h3
                  id="case-study-title"
                  className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl"
                >
                  {selected.title}
                </h3>
                <p className="mt-1 text-sm text-fuchsia-300">{selected.subtitle}</p>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-zinc-300 sm:text-[0.96rem]">
                {selected.context}
              </p>

              {/* Animated Architecture Flow */}
              <div className="mt-6">
                <ArchitectureFlow nodes={selected.architecture.nodes} />
              </div>

              {/* Engineering Highlights */}
              <div className="mt-6">
                <h4 className="mb-3 font-display text-sm font-semibold tracking-wide text-white uppercase">
                  Key Contributions
                </h4>
                <ul className="space-y-2.5">
                  {selected.highlights.map((item, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04 }}
                      className="flex gap-3 text-sm leading-relaxed text-zinc-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-purple-400" />
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Full Tech Stack */}
              <div className="mt-6 flex flex-wrap gap-2">
                {selected.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-lg border border-purple-400/15 bg-purple-500/[0.06] px-2.5 py-1 font-mono text-[11px] text-purple-100"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Modal Footer */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                {selected.links?.github ? (
                  <a
                    href={selected.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-purple-500 to-fuchsia-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5"
                  >
                    <Github className="h-4 w-4" />
                    <span>{selected.links.label}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 text-xs text-zinc-400">
                    <Lock className="h-3.5 w-3.5 text-purple-400" />
                    {selected.links?.label}
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-xl border border-white/12 px-4 py-2 text-xs font-medium text-zinc-300 transition hover:border-purple-400/35 hover:text-white"
                >
                  Close Preview
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
