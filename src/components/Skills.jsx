import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Cloud,
  Code2,
  Database,
  HeartHandshake,
  PlugZap,
  Wrench,
} from 'lucide-react'
import { skillCategories } from '../data/portfolioData'
import SectionHeader from './SectionHeader'

const iconMap = {
  backend: Code2,
  apis: PlugZap,
  databases: Database,
  devops: Cloud,
  tools: Wrench,
  practices: HeartHandshake,
}

export default function Skills() {
  const [activeId, setActiveId] = useState(skillCategories[0].id)
  const current =
    skillCategories.find((cat) => cat.id === activeId) || skillCategories[0]

  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionHeader
        eyebrow="Technical Craft"
        title="Tools & practices I trust"
        highlight="every day."
        description="Switch categories to see the technologies I work with and how each fits into reliable backend engineering."
      />

      {/* Category Switcher */}
      <div
        role="group"
        aria-label="Skill categories"
        className="mt-10 flex flex-wrap gap-2"
      >
        {skillCategories.map((cat) => {
          const Icon = iconMap[cat.id] || Code2
          const isActive = cat.id === activeId
          return (
            <button
              key={cat.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveId(cat.id)}
              className={`relative inline-flex items-center gap-2 rounded-2xl border px-4 py-2.5 text-xs font-medium transition sm:text-sm ${
                isActive
                  ? 'border-purple-400/45 text-purple-100'
                  : 'border-white/10 bg-white/[0.025] text-zinc-400 hover:border-purple-400/25 hover:text-white'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="skill-tab-glow"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="absolute inset-0 z-0 rounded-2xl bg-gradient-to-r from-violet-600/30 via-purple-500/22 to-fuchsia-500/20 shadow-[0_10px_30px_-10px_rgba(168,85,247,0.65)]"
                />
              )}
              <Icon
                className={`relative z-10 h-4 w-4 ${isActive ? 'text-fuchsia-300' : 'text-zinc-500'}`}
              />
              <span className="relative z-10">{cat.label}</span>
            </button>
          )
        })}
      </div>

      {/* Animated Category Content */}
      <div className="glass-panel mt-6 rounded-3xl p-6 sm:p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex flex-col justify-between gap-2 border-b border-white/[0.08] pb-5 sm:flex-row sm:items-end">
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  {current.label}
                </h3>
                <p className="mt-1 text-sm text-zinc-400">{current.tagline}</p>
              </div>
              <span className="font-mono text-xs text-purple-300/85">
                {current.skills.length} capabilities
              </span>
            </div>

            <div className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {current.skills.map((skill, idx) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 14, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: idx * 0.045, duration: 0.35 }}
                  whileHover={{ y: -3, borderColor: 'rgba(192, 132, 252, 0.42)' }}
                  className="group rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-semibold text-white group-hover:text-purple-200">
                      {skill.name}
                    </span>
                    <span className="h-2 w-2 rounded-full bg-gradient-to-br from-purple-400 to-fuchsia-400 opacity-80 transition-transform group-hover:scale-125" />
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                    {skill.note}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
