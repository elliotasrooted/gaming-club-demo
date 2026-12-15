import { motion } from 'framer-motion'
import { Clock, Instagram, LucideIcon, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react'
import { club } from '../data/club'
import { Button, Reveal, Section } from './ui'

const rows: { icon: LucideIcon; label: string; value: string; href?: string }[] = [
  { icon: MapPin, label: 'Адрес', value: club.address },
  { icon: Clock, label: 'График работы', value: club.hours },
  { icon: Phone, label: 'Телефон', value: club.phone, href: club.tel },
  { icon: MessageCircle, label: 'WhatsApp', value: club.phone, href: club.wa },
  { icon: Instagram, label: 'Instagram', value: club.instaHandle, href: club.insta },
]

export function Contacts() {
  return (
    <Section id="contacts" title="Как нас найти">
      <div className="grid gap-6 lg:grid-cols-2">
        <Reveal>
          <ul className="space-y-3">
            {rows.map(({ icon: I, label, value, href }) => {
              const body = (<><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent-soft"><I size={20} /></span>
                <span><span className="block text-xs text-white/45">{label}</span><span className="font-semibold">{value}</span></span></>)
              const cls = 'flex items-center gap-4 rounded-2xl border border-white/10 bg-panel p-4'
              return <li key={label}>{href
                ? <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className={`${cls} transition hover:border-accent/60 hover:bg-white/5`}>{body}</a>
                : <div className={cls}>{body}</div>}</li>
            })}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="relative flex h-full min-h-[320px] flex-col items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-panel p-8 text-center"
            style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.04) 1px,transparent 1px)', backgroundSize: '36px 36px' }}>
            <div className="absolute h-64 w-64 rounded-full bg-accent/20 blur-3xl" />
            <div className="relative mb-5 flex h-16 w-16 items-center justify-center">
              <motion.span animate={{ scale: [1, 2], opacity: [0.5, 0] }} transition={{ duration: 2, repeat: Infinity }} className="absolute inset-0 rounded-full bg-accent" />
              <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-accent shadow-glowLg"><MapPin /></span>
            </div>
            <p className="relative font-display text-lg font-semibold">{club.address}</p>
            <p className="relative mt-2 text-sm text-white/55">Метро «Басенова», 150 м</p>
            <div className="relative mt-6 flex flex-wrap justify-center gap-3">
              <Button href={club.route}><Navigation size={16} />Построить маршрут</Button>
              <Button variant="ghost" href={club.gis}>Открыть в 2ГИС</Button>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
