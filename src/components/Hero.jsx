import { useEffect, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion'
import {
  ArrowDownRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react'
import balajiAvatar from '../assets/balaji-avatar.jpg'
import { profile } from '../data/portfolioData'

const greetingBubbles = [
  'Hey there! Welcome to my space',
  "I'm Balaji — nice to meet you",
  'Scroll down to see what I build',
  'Always happy to chat backend!',
]

export default function Hero({ onCopy }) {
  const [roleIndex, setRoleIndex] = useState(0)
  const [bubbleIndex, setBubbleIndex] = useState(0)
  const [copiedEmail, setCopiedEmail] = useState(false)

  // Smooth GPU-composited cursor tilt for the 3D welcome avatar
  const tiltX = useMotionValue(0)
  const tiltY = useMotionValue(0)
  const smoothRotateY = useSpring(useTransform(tiltX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 180,
    damping: 22,
  })
  const smoothRotateX = useSpring(useTransform(tiltY, [-0.5, 0.5], [10, -10]), {
    stiffness: 180,
    damping: 22,
  })

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.rolesCycle.length)
    }, 3000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const id = setInterval(() => {
      setBubbleIndex((prev) => (prev + 1) % greetingBubbles.length)
    }, 4200)
    return () => clearInterval(id)
  }, [])

  const handleAvatarMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    tiltX.set((e.clientX - rect.left) / rect.width - 0.5)
    tiltY.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleAvatarLeave = () => {
    tiltX.set(0)
    tiltY.set(0)
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopiedEmail(true)
      onCopy?.('Email address copied — looking forward to hearing from you!')
      setTimeout(() => setCopiedEmail(false), 2200)
    } catch {
      onCopy?.(profile.email)
    }
  }

  return (
    <section
      id="top"
      className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-start px-5 pt-24 pb-14 sm:px-8 lg:pt-28"
    >
      {/* Centered Bold Single-Line Name — fluidly scaled for every screen width (320px → 4K) */}
      <motion.h1
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="mb-8 text-center font-display text-[clamp(1.9rem,7.8vw,5.1rem)] font-extrabold leading-[1.06] tracking-tight whitespace-nowrap sm:mb-10 lg:mb-12"
      >
        <span className="text-gradient-purple">{profile.firstName}</span>{' '}
        <span className="text-gradient-silver">{profile.lastName}</span>
      </motion.h1>

      <div className="grid flex-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
        {/* Left: Clean Role, Summary & Actions */}
        <div className="order-2 lg:order-1 lg:col-span-6">
          {/* Animated Cycling Role Bar */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex h-9 items-center gap-2.5 font-mono text-sm sm:text-base"
          >
            <span className="text-fuchsia-400">&gt;</span>
            <div className="relative h-7 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={profile.rolesCycle[roleIndex]}
                  initial={{ y: 22, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -22, opacity: 0 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block font-semibold text-purple-300"
                >
                  {profile.rolesCycle[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
            <span className="h-4 w-[2px] animate-pulse bg-fuchsia-400" />
          </motion.div>

          {/* Crisp Intro Copy */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-zinc-300/90 sm:text-[1.05rem]"
          >
            {profile.heroSummary}
          </motion.p>

          {/* Location + Tagline */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.36 }}
            className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-zinc-400"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-purple-400" />
              {profile.location}
            </span>
            <span className="font-mono text-zinc-500">{profile.tagline}</span>
          </motion.div>

          {/* Clean Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.44 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-purple-500 to-fuchsia-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_38px_-12px_rgba(168,85,247,0.85)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_44px_-10px_rgba(192,132,252,0.9)] active:scale-[0.98]"
            >
              <span>Explore Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href={profile.resumeUrl}
              download={profile.resumeFileName}
              className="inline-flex items-center gap-2 rounded-xl border border-purple-400/25 bg-white/[0.03] px-5 py-3 text-sm font-medium text-purple-100 backdrop-blur-md transition-all hover:border-purple-400/55 hover:bg-purple-500/[0.12]"
            >
              <Download className="h-4 w-4 text-purple-300" />
              <span>Resume</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-transparent px-4 py-3 text-sm font-medium text-zinc-300 transition hover:border-purple-400/40 hover:text-purple-200"
            >
              {copiedEmail ? (
                <Check className="h-4 w-4 text-fuchsia-300" />
              ) : (
                <Copy className="h-4 w-4 text-purple-400" />
              )}
              <span>{copiedEmail ? 'Copied!' : 'Copy Email'}</span>
            </button>
          </motion.div>

          {/* Minimal Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.54 }}
            className="mt-7 flex items-center gap-2.5"
          >
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-300 transition-all hover:-translate-y-0.5 hover:border-purple-400/50 hover:bg-purple-500/15 hover:text-purple-200"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-300 transition-all hover:-translate-y-0.5 hover:border-fuchsia-400/50 hover:bg-fuchsia-500/15 hover:text-fuchsia-200"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Send email to Balaji"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-300 transition-all hover:-translate-y-0.5 hover:border-purple-400/50 hover:bg-purple-500/15 hover:text-purple-200"
            >
              <Mail className="h-4 w-4" />
            </a>
          </motion.div>
        </div>

        {/* Right: Minimal 3D Waving Welcome Character Stage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 flex flex-col items-center justify-center lg:order-2 lg:col-span-6"
        >
          <div
            onMouseMove={handleAvatarMove}
            onMouseLeave={handleAvatarLeave}
            style={{ perspective: 950 }}
            className="relative flex h-[275px] w-[275px] items-center justify-center sm:h-[380px] sm:w-[380px] lg:h-[400px] lg:w-[400px]"
          >
            {/* Soft Ambient Violet Halo */}
            <div
              className="pointer-events-none absolute inset-4 rounded-full opacity-60 blur-[60px]"
              style={{
                background:
                  'radial-gradient(circle, rgba(168,85,247,0.5) 0%, rgba(124,58,237,0.28) 48%, transparent 74%)',
              }}
            />

            {/* Rotating Outer Orbital Ring */}
            <div className="animate-spin-slow pointer-events-none absolute inset-2 rounded-full border border-dashed border-purple-400/25">
              <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-fuchsia-400 shadow-[0_0_16px_rgba(232,121,249,0.95)]" />
              <span className="absolute right-4 bottom-8 h-2 w-2 rounded-full bg-purple-300 shadow-[0_0_12px_rgba(216,180,254,0.9)]" />
            </div>

            {/* Inner Counter-Rotating Ring */}
            <div className="animate-spin-slow-reverse pointer-events-none absolute inset-11 rounded-full border border-purple-500/20">
              <span className="absolute bottom-2 left-6 h-2 w-2 rounded-full bg-violet-400 shadow-[0_0_12px_rgba(167,139,250,0.95)]" />
            </div>

            {/* Interactive Speech Bubble */}
            <motion.button
              type="button"
              onClick={() => setBubbleIndex((prev) => (prev + 1) % greetingBubbles.length)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="absolute -top-2 left-1/2 z-20 max-w-[calc(100vw-2.5rem)] -translate-x-1/2 rounded-2xl border border-purple-400/35 bg-[#0e091b]/90 px-3.5 py-2 text-left shadow-[0_12px_32px_-8px_rgba(168,85,247,0.6)] backdrop-blur-xl sm:top-2 sm:left-0 sm:translate-x-0"
              aria-label="Cycle welcome greeting message"
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={bubbleIndex}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.25 }}
                  className="block whitespace-nowrap text-[11px] font-medium text-purple-100 sm:text-xs"
                >
                  {greetingBubbles[bubbleIndex]}
                </motion.span>
              </AnimatePresence>
              <span className="absolute right-1/2 -bottom-1.5 h-3 w-3 translate-x-1/2 rotate-45 border-r border-b border-purple-400/35 bg-[#0e091b] sm:right-6 sm:translate-x-0" />
            </motion.button>

            {/* 3D Animated Character with Tilt & Breathing Float */}
            <motion.div
              style={{
                rotateX: smoothRotateX,
                rotateY: smoothRotateY,
                transformStyle: 'preserve-3d',
              }}
              className="relative z-10 flex items-center justify-center"
            >
              <motion.img
                src={balajiAvatar}
                alt="Stylized 3D animated character of Balaji waving hello"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
                className="avatar-blend-mask h-[240px] w-[240px] select-none object-cover object-top drop-shadow-[0_24px_50px_rgba(168,85,247,0.45)] sm:h-[325px] sm:w-[325px] lg:h-[345px] lg:w-[345px]"
              />
            </motion.div>

            {/* Minimal Experience Chip */}
            <motion.div
              animate={{ y: [0, 7, 0] }}
              transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
              className="absolute bottom-4 left-0 z-20 flex items-center gap-2 rounded-xl border border-white/10 bg-[#0e091b]/90 px-3 py-2 shadow-lg backdrop-blur-xl sm:bottom-10 sm:-left-2"
            >
              <Sparkles className="h-3.5 w-3.5 text-purple-400" />
              <div className="leading-tight">
                <p className="font-display text-xs font-bold text-white">3+ Years</p>
                <p className="font-mono text-[9px] text-zinc-400">Backend Dev</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Minimal Scroll Hint */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="mx-auto mt-10 hidden items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-zinc-500 uppercase transition hover:text-purple-300 sm:inline-flex"
      >
        <span>Scroll to explore</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="text-purple-400"
        >
          ↓
        </motion.span>
      </motion.a>
    </section>
  )
}
