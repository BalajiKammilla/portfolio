import { useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll } from 'framer-motion'
import { Briefcase, Calendar, ChevronDown, Layers } from 'lucide-react'
import { experiences } from '../data/portfolioData'
import SectionHeader from './SectionHeader'

function ExperienceCard({ exp, idx }) {
  const [expandedGroup, setExpandedGroup] = useState(0)
  const isFuchsia = exp.accent === 'cyan'

  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="relative pl-9 sm:pl-12"
    >
      {/* Timeline Node */}
      <div
        className={`absolute top-7 left-0 flex h-6 w-6 -translate-x-[11px] items-center justify-center rounded-full border-2 bg-[#05040A] ${
          isFuchsia
            ? 'border-fuchsia-400 shadow-[0_0_18px_rgba(232,121,249,0.85)]'
            : 'border-purple-400 shadow-[0_0_18px_rgba(168,85,247,0.85)]'
        }`}
      >
        <span
          className={`h-2 w-2 rounded-full ${isFuchsia ? 'bg-fuchsia-300' : 'bg-purple-300'}`}
        />
      </div>

      <div className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-5 sm:flex-row sm:items-start">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold ${
                  isFuchsia
                    ? 'border-fuchsia-400/25 bg-fuchsia-500/12 text-fuchsia-200'
                    : 'border-purple-400/25 bg-purple-500/12 text-purple-200'
                }`}
              >
                <Layers className="h-3 w-3" />
                Project: {exp.project}
              </span>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-zinc-300">
                {exp.duration}
              </span>
            </div>

            <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
              {exp.role}
            </h3>
            <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-zinc-400">
              <Briefcase className="h-3.5 w-3.5 text-purple-400" />
              {exp.company}
            </p>
          </div>

          <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-purple-400/18 bg-purple-500/[0.06] px-3.5 py-2 font-mono text-xs text-purple-100">
            <Calendar className="h-3.5 w-3.5 text-fuchsia-400" />
            {exp.period}
          </div>
        </div>

        {/* Summary */}
        <p className="mt-5 text-sm leading-relaxed text-zinc-300 sm:text-[0.96rem]">
          {exp.summary}
        </p>

        {/* Interactive Accordions */}
        <div className="mt-6 space-y-2.5">
          {exp.groups.map((group, gIdx) => {
            const isOpen = expandedGroup === gIdx
            const panelId = `exp-${exp.id}-group-${gIdx}`
            return (
              <div
                key={group.title}
                className="overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.02] transition-colors hover:border-purple-400/25"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setExpandedGroup(isOpen ? -1 : gIdx)}
                  className="flex w-full items-center justify-between px-4 py-3.5 text-left"
                >
                  <span className="flex items-center gap-2.5 text-sm font-semibold text-white">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isFuchsia ? 'bg-fuchsia-400' : 'bg-purple-400'
                      }`}
                    />
                    {group.title}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="text-zinc-400"
                  >
                    <ChevronDown className="h-4 w-4" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <ul className="space-y-2.5 border-t border-white/[0.06] px-4 py-4 text-sm leading-relaxed text-zinc-300/95">
                        {group.items.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex gap-3">
                            <span
                              className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                                isFuchsia ? 'bg-fuchsia-400/85' : 'bg-purple-400/85'
                              }`}
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>

        {/* Tech Pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          {exp.tech.map((t) => (
            <span
              key={t}
              className="rounded-lg border border-white/[0.08] bg-[#040308]/80 px-2.5 py-1 font-mono text-[11px] text-zinc-300"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function Experience() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  })

  return (
    <section id="experience" className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionHeader
        eyebrow="Experience"
        title="Where I have contributed"
        highlight="in production."
        description="Real-world backend engineering across onboarding, KYC compliance, wallet lifecycles, transaction systems, and CI/CD delivery."
      />

      <div ref={containerRef} className="relative mt-14 ml-3">
        {/* Static Track */}
        <div className="absolute top-2 bottom-2 left-0 w-[2px] bg-white/[0.08]" />
        {/* Scroll-linked Glowing Beam */}
        <motion.div
          style={{ scaleY: scrollYProgress }}
          className="absolute top-2 bottom-2 left-0 w-[2px] origin-top bg-gradient-to-b from-violet-500 via-purple-400 to-fuchsia-400 shadow-[0_0_16px_rgba(168,85,247,0.85)]"
        />

        <div className="space-y-10">
          {experiences.map((exp, idx) => (
            <ExperienceCard key={exp.id} exp={exp} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  )
}
