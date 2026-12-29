import { useEffect, useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'

export default function AmbientBackground() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  const spotlightRef = useRef(null)

  useEffect(() => {
    const handleMove = (e) => {
      if (!spotlightRef.current) return
      spotlightRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`
    }
    window.addEventListener('pointermove', handleMove, { passive: true })
    return () => window.removeEventListener('pointermove', handleMove)
  }, [])

  return (
    <>
      {/* Scroll Progress Beam */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-violet-600 via-purple-400 to-fuchsia-400 shadow-[0_0_18px_rgba(168,85,247,0.85)]"
      />

      {/* Fixed Obsidian Black & Purple Atmospheric Backdrop */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#05040A]">
        {/* Architectural grid with radial fade */}
        <div
          className="bg-grid-pattern absolute inset-0 opacity-75"
          style={{
            maskImage: 'radial-gradient(ellipse 80% 62% at 50% 24%, black 18%, transparent 90%)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 62% at 50% 24%, black 18%, transparent 90%)',
          }}
        />

        {/* Top-left royal violet nebula */}
        <div
          className="animate-float-slow absolute -top-44 -left-36 h-[560px] w-[560px] rounded-full opacity-28 blur-[130px]"
          style={{
            background: 'radial-gradient(circle, rgba(124,58,237,0.9) 0%, rgba(88,28,135,0.28) 55%, transparent 75%)',
          }}
        />

        {/* Right electric purple glow */}
        <div
          className="animate-float-slower absolute top-[14%] -right-40 h-[580px] w-[580px] rounded-full opacity-24 blur-[140px]"
          style={{
            background: 'radial-gradient(circle, rgba(168,85,247,0.85) 0%, rgba(192,38,211,0.18) 55%, transparent 75%)',
          }}
        />

        {/* Bottom deep purple horizon */}
        <div
          className="animate-float-slow absolute -bottom-52 left-1/3 h-[480px] w-[660px] rounded-full opacity-20 blur-[140px]"
          style={{
            background: 'radial-gradient(circle, rgba(139,92,246,0.6) 0%, rgba(76,29,149,0.24) 52%, transparent 75%)',
          }}
        />

        {/* Soft desktop cursor spotlight (GPU-composited, zero re-renders) */}
        <div
          ref={spotlightRef}
          className="fixed top-0 left-0 hidden h-[500px] w-[500px] rounded-full will-change-transform md:block"
          style={{
            transform: 'translate3d(-1000px, -1000px, 0) translate(-50%, -50%)',
            background:
              'radial-gradient(circle, rgba(168,85,247,0.095) 0%, rgba(124,58,237,0.04) 38%, transparent 70%)',
          }}
        />

        {/* Deep obsidian edge vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, transparent 42%, rgba(5,4,10,0.82) 100%)',
          }}
        />
      </div>
    </>
  )
}
