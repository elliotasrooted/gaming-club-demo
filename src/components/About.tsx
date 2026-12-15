import { Gamepad2, ParkingCircle, Star, TrainFront, LucideIcon } from 'lucide-react'
import { club, zones } from '../data/club'
import { Reveal, Section } from './ui'

const stats: { icon: LucideIcon; v: string; t: string }[] = [
  { icon: Star, v: club.rating, t: `рейтинг, ${club.reviews} оценок` },
  { icon: Gamepad2, v: String(zones.length), t: 'игровые зоны' },
  { icon: TrainFront, v: '150 м', t: 'до метро «Басенова»' },
  { icon: ParkingCircle, v: '13', t: 'парковочных мест' },
]

export function About() {
  return (
    <Section id="about" title="Клуб, где всё для игры">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <div className="group relative overflow-hidden rounded-3xl border border-white/10">
            <img src={zones[1].photo} alt="Игровой зал клуба" className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-lg leading-relaxed text-white/70">
            {club.name} находится на улице Розыбакиева, 153а, в пяти минутах ходьбы от метро. Здесь три игровые зоны с разным уровнем оборудования, работа круглосуточная, а оплатить можно любым удобным способом.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-3">
            {stats.map(({ icon: I, v, t }) => (
              <div key={t} className="rounded-2xl border border-white/10 bg-panel p-5 transition hover:border-accent/50">
                <I size={18} className="text-accent-soft" />
                <div className="mt-3 font-display text-2xl font-semibold">{v}</div>
                <div className="mt-1 text-sm text-white/55">{t}</div>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {club.payments.map((p) => <span key={p} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/65">{p}</span>)}
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
