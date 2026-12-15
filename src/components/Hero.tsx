import { motion } from 'framer-motion'
import { Clock, Star, TrainFront } from 'lucide-react'
import { club, zones } from '../data/club'
import { Button } from './ui'
import { useDemo } from './Toast'

const up = (d = 0) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay: d } })

function Orbits() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className="absolute -top-40 left-1/2 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-accent/20 blur-[140px]" />
      <motion.svg animate={{ rotate: 360 }} transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
        className="absolute -right-48 top-10 h-[720px] w-[720px] opacity-30" viewBox="0 0 400 400" fill="none">
        <circle cx="200" cy="200" r="190" stroke="white" strokeOpacity=".25" />
        <circle cx="200" cy="200" r="130" stroke="white" strokeOpacity=".2" strokeDasharray="2 8" />
        <circle cx="200" cy="200" r="70" stroke="white" strokeOpacity=".2" />
        <circle cx="390" cy="200" r="5" fill="#A38BFF" /><circle cx="200" cy="70" r="4" fill="#67E8F9" />
      </motion.svg>
    </div>
  )
}

export function Hero() {
  const demo = useDemo()
  return (
    <section id="top" className="relative overflow-hidden pb-16 pt-28 lg:pt-36">
      <Orbits />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-[1.1fr_.9fr]">
        <div>
          <motion.span {...up()} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-white/70 backdrop-blur">
            <Star size={14} className="fill-accent-soft text-accent-soft" /> {club.rating} · {club.reviews} оценок в 2ГИС
          </motion.span>
          <motion.h1 {...up(0.1)} className="mt-6 font-display text-4xl font-bold leading-[1.1] sm:text-5xl lg:text-6xl">Играй на новом уровне</motion.h1>
          <motion.p {...up(0.2)} className="mt-6 max-w-lg text-lg text-white/65">
            {club.name} в Алматы: {zones.length} игровые зоны, мощные ПК и круглосуточный режим.
          </motion.p>
          <motion.div {...up(0.3)} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button onClick={() => demo()}>Забронировать</Button>
            <Button variant="ghost" href="#pricing">Посмотреть тарифы</Button>
          </motion.div>
        </div>
        <motion.div {...up(0.3)} className="relative mx-auto w-full max-w-sm">
          <div className="absolute -inset-6 rounded-[2rem] bg-accent/30 blur-3xl" />
          <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="relative overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
            <img src={zones[2].photo} alt="Игровой зал Space Cyber Game Club" className="aspect-[3/4] w-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 bg-gradient-to-t from-ink/90 to-transparent p-4 pt-16 text-xs">
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-ink/60 px-3 py-1.5 backdrop-blur"><Clock size={14} className="text-accent-soft" />{club.hours}</span>
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-ink/60 px-3 py-1.5 backdrop-blur"><TrainFront size={14} className="text-accent-soft" />Метро «Басенова», 150 м</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
