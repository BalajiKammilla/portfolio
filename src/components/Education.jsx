import { motion } from 'framer-motion'
import { Award, CheckCircle2, GraduationCap, HeartHandshake, MapPin } from 'lucide-react'
import { collaborationStyle, education } from '../data/portfolioData'
import SectionHeader from './SectionHeader'

export default function Education() {
  return (
    <section id="education" className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionHeader
        eyebrow="Education & Ethos"
        title="Grounded foundations,"
        highlight="humble mindset."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-12">
        {/* Degree Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="glass-panel glass-panel-hover relative overflow-hidden rounded-3xl p-7 sm:p-9 lg:col-span-7"
        >
          <div className="pointer-events-none absolute -top-20 -right-20 h-60 w-60 rounded-full bg-purple-600/20 blur-3xl" />

          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-purple-400/30 bg-purple-500/15 text-purple-200">
              <GraduationCap className="h-6 w-6" />
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-fuchsia-400/25 bg-fuchsia-500/12 px-3.5 py-1.5 font-mono text-xs font-semibold text-fuchsia-200">
              <Award className="h-3.5 w-3.5" />
              Score: {education.score}
            </span>
          </div>

          <h3 className="mt-6 font-display text-2xl font-bold text-white sm:text-[1.7rem]">
            {education.degree}
          </h3>
          <p className="mt-2 text-base font-medium text-purple-200/90">
            {education.institution}
          </p>
          <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-zinc-400">
            <MapPin className="h-3.5 w-3.5 text-fuchsia-400" />
            {education.location}
          </p>

          <p className="mt-5 text-sm leading-relaxed text-zinc-300 sm:text-[0.96rem]">
            {education.summary}
          </p>
        </motion.div>

        {/* How I Work With Teams Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="glass-panel glass-panel-hover rounded-3xl p-7 sm:p-9 lg:col-span-5"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-fuchsia-400/25 bg-fuchsia-500/12 text-fuchsia-200">
            <HeartHandshake className="h-6 w-6" />
          </div>
          <h3 className="mt-6 font-display text-xl font-bold text-white">
            How I work with teams
          </h3>
          <ul className="mt-5 space-y-3.5">
            {collaborationStyle.map((item, i) => (
              <li key={i} className="flex gap-3 text-sm leading-relaxed text-zinc-300">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-purple-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
