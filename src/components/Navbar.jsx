import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import { profile } from '../data/portfolioData'

const navItems = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('about')
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36)
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        setActive(navItems[navItems.length - 1].id)
        return
      }
      const sections = navItems.map((i) => document.getElementById(i.id)).filter(Boolean)
      const scrollPos = window.scrollY + 220
      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i].offsetTop <= scrollPos) {
          setActive(sections[i].id)
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-4 sm:px-6">
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 sm:px-5 ${
          scrolled
            ? 'border border-purple-400/18 bg-[#08050f]/85 shadow-[0_14px_44px_-14px_rgba(124,58,237,0.4)] backdrop-blur-xl'
            : 'border border-white/[0.06] bg-[#08050f]/45 backdrop-blur-md'
        }`}
      >
        {/* Brand Monogram */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 focus:outline-none"
          aria-label="Balaji Kammilla home"
        >
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-purple-400/35 bg-gradient-to-br from-purple-500/25 via-violet-600/20 to-fuchsia-500/15 font-display text-sm font-bold text-purple-100 shadow-[0_0_20px_-6px_rgba(168,85,247,0.6)] transition-transform duration-300 group-hover:scale-105">
            {profile.initials}
            <span className="absolute -right-0.5 -bottom-0.5 h-2 w-2 rounded-full bg-fuchsia-400 shadow-[0_0_8px_rgba(232,121,249,0.95)]" />
          </div>
          <div className="hidden sm:block">
            <p className="font-display text-sm font-semibold leading-none text-white">
              {profile.name}
            </p>
            <p className="mt-1 font-mono text-[10px] tracking-wider text-purple-300/75">
              Java Developer
            </p>
          </div>
        </a>

        {/* Desktop Nav Pills */}
        <div className="hidden items-center gap-0.5 md:flex lg:gap-1">
          {navItems.map((item) => {
            const isActive = active === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'location' : undefined}
                onClick={() => setActive(item.id)}
                className={`relative rounded-xl px-2.5 py-2 text-xs font-medium transition-colors lg:px-3.5 ${
                  isActive ? 'text-purple-100' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 z-0 rounded-xl border border-purple-400/30 bg-purple-500/[0.14]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            )
          })}
        </div>

        {/* Resume CTA + Mobile Toggle */}
        <div className="flex items-center gap-2">
          <a
            href={profile.resumeUrl}
            download={profile.resumeFileName}
            className="inline-flex items-center gap-2 rounded-xl border border-purple-400/35 bg-purple-500/12 px-3.5 py-2 text-xs font-semibold text-purple-100 transition-all hover:border-purple-300/65 hover:bg-purple-500/24 hover:shadow-[0_0_24px_-6px_rgba(168,85,247,0.7)]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-200 transition hover:border-purple-400/35 md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-2 max-w-6xl rounded-2xl border border-purple-400/20 bg-[#0a0613]/95 p-3 shadow-2xl backdrop-blur-xl md:hidden"
          >
            <div className="grid grid-cols-2 gap-1.5">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={active === item.id ? 'location' : undefined}
                  onClick={() => {
                    setActive(item.id)
                    setMobileOpen(false)
                  }}
                  className={`rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                    active === item.id
                      ? 'border border-purple-400/30 bg-purple-500/15 text-purple-100'
                      : 'text-zinc-300 hover:bg-white/[0.05] hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
