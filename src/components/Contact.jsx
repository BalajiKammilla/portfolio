import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Heart,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react'
import { profile } from '../data/portfolioData'
import SectionHeader from './SectionHeader'

export default function Contact({ onCopy, onCelebrate }) {
  const [copiedField, setCopiedField] = useState(null)
  const [name, setName] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')

  const copyValue = async (value, label, key) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedField(key)
      onCopy?.(`${label} copied — thank you for reaching out!`)
      setTimeout(() => setCopiedField(null), 2200)
    } catch {
      onCopy?.(value)
    }
  }

  const handleCompose = (e) => {
    e.preventDefault()
    const cleanName = name.trim()
    const finalSubject = subject.trim() || `Hello Balaji — from ${cleanName || 'Portfolio Visitor'}`
    const finalBody = [
      `Hi Balaji,`,
      ``,
      message.trim() || `I came across your portfolio and would love to connect.`,
      ``,
      cleanName ? `Warm regards,\n${cleanName}` : `Warm regards,`,
    ].join('\n')

    onCelebrate?.(cleanName)
    onCopy?.('Opening your email app — thank you for reaching out!')

    setTimeout(() => {
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
        finalSubject
      )}&body=${encodeURIComponent(finalBody)}`
    }, 350)
  }

  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-5 pt-24 pb-16 sm:px-8">
      <SectionHeader
        eyebrow="Get In Touch"
        title="Always happy to start a"
        highlight="kind conversation."
        description="Whether you have an exciting backend role, a project idea, or simply want to connect — thank you for your time. I would be genuinely glad to hear from you."
        align="center"
      />

      <div className="mt-14 grid gap-6 lg:grid-cols-12">
        {/* Direct Contact Cards */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="space-y-4 lg:col-span-5"
        >
          {/* Email Card */}
          <div className="glass-panel glass-panel-hover rounded-3xl p-6">
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-400/25 bg-purple-500/12 text-purple-300">
                <Mail className="h-4 w-4" />
              </div>
              <button
                type="button"
                onClick={() => copyValue(profile.email, 'Email address', 'email')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-zinc-300 transition hover:border-purple-400/40 hover:text-purple-200"
              >
                {copiedField === 'email' ? (
                  <Check className="h-3 w-3 text-fuchsia-300" />
                ) : (
                  <Copy className="h-3 w-3" />
                )}
                {copiedField === 'email' ? 'Copied' : 'Copy'}
              </button>
            </div>
            <p className="mt-4 text-xs font-medium tracking-wider text-zinc-500 uppercase">
              Email
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-1 block break-all font-display text-base font-semibold text-white transition hover:text-purple-300"
            >
              {profile.email}
            </a>
          </div>

          {/* Phone Card */}
          <div className="glass-panel glass-panel-hover rounded-3xl p-6">
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-fuchsia-400/25 bg-fuchsia-500/12 text-fuchsia-300">
                <Phone className="h-4 w-4" />
              </div>
              <button
                type="button"
                onClick={() => copyValue(profile.phone, 'Phone number', 'phone')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-zinc-300 transition hover:border-fuchsia-400/40 hover:text-fuchsia-200"
              >
                {copiedField === 'phone' ? (
                  <Check className="h-3 w-3 text-fuchsia-300" />
                ) : (
                  <Copy className="h-3 w-3" />
                )}
                {copiedField === 'phone' ? 'Copied' : 'Copy'}
              </button>
            </div>
            <p className="mt-4 text-xs font-medium tracking-wider text-zinc-500 uppercase">
              Phone
            </p>
            <a
              href={`tel:${profile.phone.replace(/[^+\d]/g, '')}`}
              className="mt-1 block font-display text-base font-semibold text-white transition hover:text-fuchsia-300"
            >
              {profile.phone}
            </a>
          </div>

          {/* Social & Resume Quick Links */}
          <div className="grid grid-cols-3 gap-3">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="glass-panel glass-panel-hover flex flex-col items-center gap-2 rounded-2xl p-4 text-xs font-medium text-zinc-300 hover:text-purple-200"
            >
              <Linkedin className="h-4 w-4 text-purple-300" />
              <span className="inline-flex items-center gap-0.5">
                LinkedIn
                <ArrowUpRight className="h-3 w-3" />
              </span>
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="glass-panel glass-panel-hover flex flex-col items-center gap-2 rounded-2xl p-4 text-xs font-medium text-zinc-300 hover:text-fuchsia-200"
            >
              <Github className="h-4 w-4 text-fuchsia-300" />
              <span className="inline-flex items-center gap-0.5">
                GitHub
                <ArrowUpRight className="h-3 w-3" />
              </span>
            </a>
            <a
              href={profile.resumeUrl}
              download={profile.resumeFileName}
              className="glass-panel glass-panel-hover flex flex-col items-center gap-2 rounded-2xl p-4 text-xs font-medium text-zinc-300 hover:text-purple-200"
            >
              <Download className="h-4 w-4 text-purple-300" />
              <span>Resume</span>
            </a>
          </div>
        </motion.div>

        {/* Polite Quick Note Composer */}
        <motion.form
          onSubmit={handleCompose}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, delay: 0.08 }}
          className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7"
        >
          <div className="mb-6">
            <h3 className="font-display text-xl font-bold text-white">
              Send a quick note
            </h3>
            <p className="mt-1 text-sm text-zinc-400">
              Compose your message below and it opens directly in your email app — zero clutter, zero spam.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1.5 block text-xs font-medium text-zinc-400"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Morgan"
                className="w-full rounded-xl border border-white/10 bg-[#040308]/80 px-4 py-3 text-sm text-white placeholder-zinc-500 transition focus:border-purple-400/60 focus:ring-2 focus:ring-purple-500/20 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-xs font-medium text-zinc-400"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Backend opportunity / Say hello"
                className="w-full rounded-xl border border-white/10 bg-[#040308]/80 px-4 py-3 text-sm text-white placeholder-zinc-500 transition focus:border-purple-400/60 focus:ring-2 focus:ring-purple-500/20 focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-4">
            <label
              htmlFor="contact-message"
              className="mb-1.5 block text-xs font-medium text-zinc-400"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Hi Balaji, I enjoyed exploring your portfolio and would love to connect..."
              className="w-full resize-none rounded-xl border border-white/10 bg-[#040308]/80 px-4 py-3 text-sm text-white placeholder-zinc-500 transition focus:border-purple-400/60 focus:ring-2 focus:ring-purple-500/20 focus:outline-none"
            />
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs text-zinc-500">
              Typically responds warmly within 24 hours.
            </span>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-purple-500 to-fuchsia-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_34px_-12px_rgba(168,85,247,0.85)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-10px_rgba(192,132,252,0.9)] active:scale-[0.98]"
            >
              <Send className="h-4 w-4" />
              <span>Compose Email</span>
            </button>
          </div>
        </motion.form>
      </div>

      {/* Footer */}
      <footer className="mt-20 border-t border-purple-500/15 pt-8">
        <div className="flex flex-col items-center justify-between gap-4 text-center text-xs text-zinc-500 sm:flex-row sm:text-left">
          <p className="inline-flex items-center gap-1.5">
            Thank you for scrolling through — crafted with
            <Heart className="h-3.5 w-3.5 fill-fuchsia-400/85 text-fuchsia-400" />
            by <span className="font-medium text-zinc-300">{profile.name}</span>.
          </p>
          <p className="font-mono text-[11px] text-zinc-500">
            © {new Date().getFullYear()} • Java · Spring Boot · Cloud
          </p>
        </div>
      </footer>
    </section>
  )
}
