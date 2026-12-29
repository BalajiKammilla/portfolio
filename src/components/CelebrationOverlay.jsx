import { useEffect, useMemo } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MailCheck, PartyPopper, Sparkles, X } from 'lucide-react'
import avatarCelebrate from '../assets/balaji-celebrate.jpg'

const COLORS = ['#a855f7', '#c084fc', '#e879f9', '#7c3aed', '#f5d0fe', '#ffffff']

export default function CelebrationOverlay({ open, onClose, senderName }) {
  const confetti = useMemo(
    () =>
      Array.from({ length: 48 }, (_, i) => {
        const angle = (i / 48) * Math.PI * 2 + (i % 3) * 0.14
        const radius = 150 + (i % 5) * 65
        return {
          id: i,
          x: Math.cos(angle) * radius,
          y: Math.sin(angle) * radius - 40,
          fallY: Math.sin(angle) * radius + 160 + (i % 4) * 55,
          rotate: (i % 2 === 0 ? 1 : -1) * (180 + (i % 5) * 90),
          color: COLORS[i % COLORS.length],
          size: i % 3 === 0 ? 11 : i % 2 === 0 ? 8 : 6,
          isCircle: i % 4 === 0,
          delay: (i % 6) * 0.035,
          duration: 1.9 + (i % 4) * 0.35,
        }
      }),
    []
  )

  useEffect(() => {
    if (!open) return
    const timer = setTimeout(() => onClose?.(), 4800)
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#040208]/78 p-4 backdrop-blur-md"
        >
          {/* Expanding Purple Shockwave Rings */}
          {[0, 1].map((ring) => (
            <motion.span
              key={ring}
              initial={{ scale: 0.25, opacity: 0.75 }}
              animate={{ scale: 2.8, opacity: 0 }}
              transition={{ duration: 1.6, delay: ring * 0.22, ease: 'easeOut' }}
              className="pointer-events-none absolute h-64 w-64 rounded-full border-2 border-purple-400/60"
            />
          ))}

          {/* Full-Screen Radial Confetti Burst */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            {confetti.map((p) => (
              <motion.span
                key={p.id}
                initial={{ x: 0, y: 0, scale: 0, rotate: 0, opacity: 1 }}
                animate={{
                  x: [0, p.x * 0.9, p.x * 1.15],
                  y: [0, p.y, p.fallY],
                  scale: [0, 1.15, 0.75],
                  rotate: p.rotate,
                  opacity: [1, 1, 0],
                }}
                transition={{
                  duration: p.duration,
                  delay: p.delay,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{
                  position: 'absolute',
                  width: p.isCircle ? p.size : p.size * 1.35,
                  height: p.size,
                  borderRadius: p.isCircle ? '999px' : '3px',
                  backgroundColor: p.color,
                  boxShadow: `0 0 12px ${p.color}`,
                }}
              />
            ))}
          </div>

          {/* Centered Celebration Card with Matching Cheering 3D Pose */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="celebration-title"
            initial={{ opacity: 0, scale: 0.75, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 22 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative w-full max-w-md overflow-hidden rounded-3xl border border-purple-400/40 p-7 text-center shadow-[0_30px_90px_-15px_rgba(168,85,247,0.7)] sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close celebration"
              className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-zinc-300 transition hover:border-purple-400/45 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Cheering 3D Character with Built-In Purple Sparkle Ring */}
            <div className="relative mx-auto flex h-44 w-44 items-center justify-center">
              <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-br from-purple-500/40 via-fuchsia-500/30 to-violet-600/20 blur-2xl" />
              <motion.img
                src={avatarCelebrate}
                alt="Balaji 3D character cheering with thumbs up"
                animate={{ y: [0, -8, 0], scale: [1, 1.04, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                className="avatar-blend-mask relative h-44 w-44 object-contain mix-blend-lighten drop-shadow-[0_14px_34px_rgba(168,85,247,0.65)]"
              />
            </div>

            <div className="mx-auto mt-1 inline-flex items-center gap-1.5 rounded-full border border-fuchsia-400/35 bg-fuchsia-500/15 px-3 py-1 text-xs font-medium text-fuchsia-200">
              <PartyPopper className="h-3.5 w-3.5" />
              <span>Celebration time!</span>
            </div>

            <h3
              id="celebration-title"
              className="mt-4 font-display text-2xl font-extrabold text-gradient-purple"
            >
              Woohoo! Thank you{senderName ? `, ${senderName}` : ''}!
            </h3>

            <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
              Your email app is opening with your note ready to send. I truly appreciate you reaching out and look forward to connecting!
            </p>

            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-purple-500 to-fuchsia-500 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_28px_-8px_rgba(168,85,247,0.8)] transition hover:-translate-y-0.5"
              >
                <MailCheck className="h-4 w-4" />
                <span>Awesome!</span>
                <Sparkles className="h-3.5 w-3.5" />
              </button>
            </div>

            <motion.div
              initial={{ scaleX: 1 }}
              animate={{ scaleX: 0 }}
              transition={{ duration: 4.8, ease: 'linear' }}
              className="absolute right-0 bottom-0 left-0 h-[3px] origin-left bg-gradient-to-r from-violet-600 via-purple-400 to-fuchsia-400"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
