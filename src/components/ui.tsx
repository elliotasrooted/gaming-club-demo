import { ReactNode } from 'react'
import { motion } from 'framer-motion'

export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.6, delay, ease: 'easeOut' }}>
      {children}
    </motion.div>
  )
}

export function Section({ id, title, lead, children }: { id: string; title: string; lead?: string; children: ReactNode }) {
  return (
    <section id={id} className="relative scroll-mt-16 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="mb-12 max-w-2xl">
          <h2 className="font-display text-3xl font-semibold leading-tight sm:text-4xl">{title}</h2>
          {lead && <p className="mt-4 text-white/60">{lead}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  )
}

type BtnProps = { children: ReactNode; variant?: 'primary' | 'ghost'; href?: string; onClick?: () => void; className?: string }
export function Button({ children, variant = 'primary', href, onClick, className = '' }: BtnProps) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft ${
    variant === 'primary' ? 'bg-accent text-white shadow-glow hover:bg-accent-soft hover:shadow-glowLg'
      : 'border border-white/15 bg-white/5 text-white backdrop-blur hover:border-accent/70 hover:bg-white/10'} ${className}`
  const anim = { whileHover: { y: -2 }, whileTap: { scale: 0.97 } }
  return href
    ? <motion.a {...anim} href={href} className={cls} {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>{children}</motion.a>
    : <motion.button {...anim} type="button" onClick={onClick} className={cls}>{children}</motion.button>
}
