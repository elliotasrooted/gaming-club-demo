import { Instagram, MessageCircle, Phone } from 'lucide-react'
import { club, logo, nav } from '../data/club'

const socials = [
  { I: Instagram, href: club.insta, l: 'Instagram' }, { I: MessageCircle, href: club.wa, l: 'WhatsApp' }, { I: Phone, href: club.tel, l: 'Позвонить' },
]
export function Footer() {
  return (
    <footer className="border-t border-white/10 py-12">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3"><img src={logo} alt="" className="h-10 w-10 rounded-full" /><span className="font-display text-sm font-semibold">{club.name}</span></div>
          <p className="mt-4 text-sm text-white/55">{club.address}<br />{club.hours}</p>
        </div>
        <nav className="grid grid-cols-2 gap-2 text-sm text-white/65">
          {nav.map(([id, l]) => <a key={id} href={`#${id}`} className="transition hover:text-white">{l}</a>)}
        </nav>
        <div>
          <a href={club.tel} className="font-semibold transition hover:text-accent-soft">{club.phone}</a>
          <div className="mt-4 flex gap-3">
            {socials.map(({ I, href, l }) => (
              <a key={l} href={href} aria-label={l} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"
                className="rounded-full border border-white/10 p-3 transition hover:border-accent/60 hover:bg-accent/15 hover:shadow-glow"><I size={18} /></a>
            ))}
          </div>
        </div>
      </div>
      <p className="mt-10 text-center text-xs text-white/35">© 2026 {club.name}. Все права защищены.</p>
    </footer>
  )
}
