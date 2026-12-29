import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { ArrowUp, CheckCircle2 } from 'lucide-react'
import AmbientBackground from './components/AmbientBackground'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Education from './components/Education'
import Contact from './components/Contact'
import CelebrationOverlay from './components/CelebrationOverlay'

export default function App() {
  const [toast, setToast] = useState(null)
  const [showTopBtn, setShowTopBtn] = useState(false)
  const [celebration, setCelebration] = useState({ open: false, senderName: '' })

  const notify = useCallback((text) => {
    setToast({ id: Date.now(), text })
  }, [])

  const triggerCelebration = useCallback((senderName = '') => {
    setCelebration({ open: true, senderName })
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 2800)
    return () => clearTimeout(timer)
  }, [toast])

  useEffect(() => {
    const onScroll = () => setShowTopBtn(window.scrollY > 650)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip text-zinc-100">
        <AmbientBackground />
        <Navbar />

        <main>
          <Hero onCopy={notify} />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Education />
          <Contact onCopy={notify} onCelebrate={triggerCelebration} />
        </main>

        {/* Celebration Popup on Compose Mail */}
        <CelebrationOverlay
          open={celebration.open}
          senderName={celebration.senderName}
          onClose={() => setCelebration((prev) => ({ ...prev, open: false }))}
        />

        {/* Floating Polite Toast Notification */}
        <AnimatePresence>
          {toast && (
            <motion.div
              key={toast.id}
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 24, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              className="fixed bottom-20 left-1/2 z-[90] flex w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center gap-2.5 rounded-2xl border border-purple-400/35 bg-[#0e091b]/95 px-4 py-3 text-xs font-medium text-purple-100 shadow-[0_18px_40px_-12px_rgba(124,58,237,0.55)] backdrop-blur-xl sm:bottom-6 sm:text-sm"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-purple-300" />
              <span>{toast.text}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Scroll-to-Top Button */}
        <AnimatePresence>
          {showTopBtn && (
            <motion.a
              href="#top"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              whileHover={{ y: -3 }}
              aria-label="Scroll back to top"
              className="fixed right-6 bottom-6 z-[60] flex h-11 w-11 items-center justify-center rounded-2xl border border-purple-400/40 bg-[#0d0818]/90 text-purple-200 shadow-[0_12px_32px_-8px_rgba(168,85,247,0.55)] backdrop-blur-xl transition hover:bg-purple-500/20"
            >
              <ArrowUp className="h-4 w-4" />
            </motion.a>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  )
}
