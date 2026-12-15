import { motion } from 'framer-motion'
import { zones, fmt } from '../data/club'
import { Reveal, Section } from './ui'

export function Zones() {
  return (
    <Section id="zones" title="Три игровые зоны" lead="Выбирайте уровень оборудования под свои игры и бюджет.">
      <div className="grid gap-6 md:grid-cols-3">
        {zones.map((z, i) => (
          <Reveal key={z.id} delay={i * 0.08}>
            <motion.article whileHover={{ y: -8 }} className="group relative overflow-hidden rounded-3xl border border-white/10 bg-panel">
              <div className="relative aspect-[4/5] overflow-hidden">
                <img src={z.photo} alt={`Зона ${z.name}`} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-panel via-panel/10 to-transparent" />
              </div>
              <div className="relative -mt-16 p-6">
                <span className="mb-3 block h-1 w-10 rounded-full" style={{ background: z.color }} />
                <h3 className="font-display text-xl font-semibold">{z.name}</h3>
                <p className="mt-2 text-sm text-white/60">{z.specs.gpu} · {z.specs.monitor.replace('Asus TUF Gaming ', '')}</p>
                <p className="mt-4 text-sm text-white/50">от <span className="text-lg font-bold text-white">{fmt(z.packs[0].price)}</span> / час</p>
              </div>
              <div className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition duration-500 group-hover:opacity-100"
                style={{ boxShadow: `inset 0 0 0 1px ${z.color}88, 0 0 60px -20px ${z.color}` }} />
            </motion.article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
