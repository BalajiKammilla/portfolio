import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Cpu, Globe2, ShieldCheck, Sparkles, Terminal } from 'lucide-react'
import { principles, profile, stats, terminalEndpoints } from '../data/portfolioData'
import SectionHeader from './SectionHeader'

const iconMap = {
  ShieldCheck,
  Globe2,
  Cpu,
  Sparkles,
}

export default function About() {
  const [activeTab, setActiveTab] = useState(terminalEndpoints[0].id)
  const currentEndpoint =
    terminalEndpoints.find((ep) => ep.id === activeTab) || terminalEndpoints[0]

  return (
    <section id="about" className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionHeader
        eyebrow="About Me"
        title="Calm engineering behind"
        highlight="every API call."
        description="A brief look at who I am, the backend craft I care deeply about, and the values I bring to every team."
      />

      {/* Row 1: Modern Bento Story + Stats */}
      <div className="mt-12 grid gap-6 lg:grid-cols-12">
        {/* Story Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="glass-panel rounded-3xl p-7 sm:p-9 lg:col-span-7"
        >
          <div className="mb-5 flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-purple-300 uppercase">
            <span className="h-px w-8 bg-purple-400/60" />
            <span>My Story</span>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-zinc-300 sm:text-[0.98rem]">
            {profile.aboutStory.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap gap-2">
            {['Spring Boot', 'REST APIs', 'PostgreSQL', 'MySQL', 'Docker', 'AWS', 'Jenkins'].map(
              (tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-purple-400/20 bg-purple-500/[0.08] px-3 py-1 font-mono text-[11px] text-purple-100"
                >
                  {tag}
                </span>
              )
            )}
          </div>
        </motion.div>

        {/* Stats 2x2 Bento Grid */}
        <div className="grid grid-cols-2 gap-4 lg:col-span-5">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: idx * 0.07 }}
              whileHover={{ y: -4 }}
              className="glass-panel glass-panel-hover flex flex-col justify-between rounded-3xl p-5 sm:p-6"
            >
              <span className="font-display text-3xl font-extrabold tracking-tight text-gradient-purple sm:text-4xl">
                {stat.value}
              </span>
              <div className="mt-4">
                <p className="font-display text-sm font-semibold text-white">
                  {stat.label}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                  {stat.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Row 2: Interactive Spring Boot API Inspector + Principles Bento */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Interactive API Terminal */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="glass-panel flex flex-col overflow-hidden rounded-3xl lg:col-span-7"
        >
          {/* Window Header */}
          <div className="flex items-center justify-between border-b border-white/[0.08] bg-white/[0.02] px-5 py-3.5">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-fuchsia-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-purple-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-violet-500/80" />
            </div>
            <div className="flex items-center gap-1.5 font-mono text-[11px] text-zinc-400">
              <Terminal className="h-3.5 w-3.5 text-purple-400" />
              <span>API Inspector</span>
            </div>
            <span className="rounded-md border border-purple-400/25 bg-purple-500/12 px-2 py-0.5 font-mono text-[10px] font-medium text-purple-200">
              {currentEndpoint.status}
            </span>
          </div>

          {/* Interactive Endpoint Tabs */}
          <div
            role="group"
            aria-label="Inspect developer API endpoints"
            className="flex gap-1.5 border-b border-white/[0.06] bg-[#040308]/80 p-2"
          >
            {terminalEndpoints.map((ep) => {
              const isActive = ep.id === activeTab
              return (
                <button
                  key={ep.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveTab(ep.id)}
                  className={`relative flex-1 rounded-xl px-2.5 py-1.5 font-mono text-[11px] font-medium transition ${
                    isActive ? 'text-purple-100' : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="terminal-tab-bg"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 z-0 rounded-xl border border-purple-400/30 bg-purple-500/15"
                    />
                  )}
                  <span className="relative z-10">/{ep.id}</span>
                </button>
              )
            })}
          </div>

          {/* Request Bar */}
          <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-2.5 font-mono text-xs">
            <div className="flex items-center gap-2 truncate">
              <span className="rounded bg-fuchsia-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-fuchsia-300">
                {currentEndpoint.method}
              </span>
              <span className="truncate text-zinc-300">{currentEndpoint.path}</span>
            </div>
            <span className="shrink-0 pl-2 text-[10px] text-zinc-500">
              {currentEndpoint.latency}
            </span>
          </div>

          {/* JSON Payload */}
          <div className="flex-1 p-5 font-mono text-[12px] leading-relaxed sm:text-[12.5px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentEndpoint.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <div className="text-zinc-500">{'{'}</div>
                <div className="mt-1 space-y-1.5 pl-4">
                  {currentEndpoint.payload.map((line, idx) => (
                    <motion.div
                      key={line.key}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.045, duration: 0.25 }}
                      className="break-words"
                    >
                      <span className="text-purple-300">&quot;{line.key}&quot;</span>
                      <span className="text-zinc-500">: </span>
                      <span className="text-fuchsia-200/90">{line.value}</span>
                      {idx < currentEndpoint.payload.length - 1 && (
                        <span className="text-zinc-500">,</span>
                      )}
                    </motion.div>
                  ))}
                </div>
                <div className="mt-1 text-zinc-500">{'}'}</div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-between border-t border-white/[0.06] bg-white/[0.015] px-5 py-2.5 font-mono text-[10px] text-zinc-400">
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-fuchsia-400" />
              X-Language: en
            </span>
            <span className="text-zinc-500">Live Preview</span>
          </div>
        </motion.div>

        {/* Principles Compact Bento Stack */}
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
          {principles.map((item, idx) => {
            const Icon = iconMap[item.icon] || ShieldCheck
            const isFuchsia = item.accent === 'cyan'
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                whileHover={{ x: 4 }}
                className="glass-panel glass-panel-hover flex items-start gap-4 rounded-2xl p-4 sm:p-5"
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                    isFuchsia
                      ? 'border-fuchsia-400/25 bg-fuchsia-500/12 text-fuchsia-300'
                      : 'border-purple-400/25 bg-purple-500/12 text-purple-300'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
