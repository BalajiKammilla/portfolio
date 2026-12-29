import { motion } from 'framer-motion'

export default function SectionHeader({ eyebrow, title, highlight, description, align = 'left' }) {
  const centered = align === 'center'
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}
    >
      <div
        className={`mb-4 inline-flex items-center gap-2 rounded-full border border-purple-400/25 bg-purple-500/[0.08] px-3.5 py-1 text-xs font-medium tracking-widest text-purple-200 uppercase ${
          centered ? 'mx-auto' : ''
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-fuchsia-400 shadow-[0_0_8px_rgba(232,121,249,0.9)]" />
        {eyebrow}
      </div>
      <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.7rem] lg:leading-[1.12]">
        {title}{' '}
        {highlight && <span className="text-gradient-purple">{highlight}</span>}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-[1.03rem]">
          {description}
        </p>
      )}
    </motion.div>
  )
}
