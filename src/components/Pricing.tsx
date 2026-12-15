import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Gift } from 'lucide-react'
import { bonuses, fmt, zones } from '../data/club'
import { Button, Reveal, Section } from './ui'
import { useDemo } from './Toast'

export function Pricing() {
  const [id, setId] = useState(zones[0].id)
  const zone = zones.find((z) => z.id === id)!
  const demo = useDemo()
  return (
    <Section id="pricing" title="Тарифы" lead="Выберите зону и подходящий пакет.">
      <Reveal>
        <div role="tablist" className="mb-8 inline-flex rounded-full border border-white/10 bg-white/5 p-1 backdrop-blur">
          {zones.map((z) => (
            <button key={z.id} role="tab" aria-selected={z.id === id} onClick={() => setId(z.id)}
              className={`relative rounded-full px-5 py-2 text-sm font-semibold transition-colors ${z.id === id ? 'text-white' : 'text-white/55 hover:text-white'}`}>
              {z.id === id && <motion.span layoutId="tab" className="absolute inset-0 rounded-full bg-accent shadow-glow" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
              <span className="relative">{z.name}</span>
            </button>
          ))}
        </div>
      </Reveal>
      <AnimatePresence mode="wait">
        <motion.div key={id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {zone.packs.map((p) => (
            <motion.div key={p.label} whileHover={{ y: -4 }}
              className={`relative flex flex-col rounded-2xl border p-6 transition-colors ${p.hot ? 'border-accent/60 bg-accent/10 shadow-glow' : 'border-white/10 bg-panel hover:border-white/25'}`}>
              {p.hot && <span className="absolute right-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-semibold">Выгодно</span>}
              <div className="font-display text-lg font-semibold">{p.label}</div>
              <div className="mt-1 text-sm text-white/55">{p.note}</div>
              <div className="mb-6 mt-5 text-3xl font-bold tabular-nums">{fmt(p.price)}</div>
              <Button variant={p.hot ? 'primary' : 'ghost'} onClick={() => demo()} className="mt-auto !py-2.5">Забронировать</Button>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
      <Reveal delay={0.1}>
        <div className="mt-8 rounded-2xl border border-white/10 bg-panel p-6">
          <div className="flex items-center gap-3"><Gift size={20} className="text-accent-soft" /><h3 className="font-display text-lg font-semibold">Бонусы при пополнении счёта</h3></div>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
            {bonuses.map(([a, b]) => (
              <div key={a} className="rounded-xl border border-white/10 bg-white/5 p-4 text-center transition hover:border-accent/60">
                <div className="font-bold tabular-nums">{fmt(a)}</div><div className="mt-1 text-sm text-accent-soft">+ {fmt(b)}</div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
