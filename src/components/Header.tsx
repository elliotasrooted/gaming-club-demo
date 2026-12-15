import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { logo, nav } from '../data/club'
import { Button } from './ui'
import { useDemo } from './Toast'

export function Header() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const demo = useDemo()
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 24)
    f(); window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${solid || open ? 'border-b border-white/10 bg-ink/80 backdrop-blur-xl' : ''}`}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="flex items-center gap-3">
          <img src={logo} alt="" className="h-9 w-9 rounded-full" />
          <span className="font-display text-sm font-semibold">Space Cyber</span>
        </a>
        <nav className="hidden gap-7 lg:flex">
          {nav.map(([id, l]) => <a key={id} href={`#${id}`} className="text-sm text-white/65 transition hover:text-white">{l}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          <Button onClick={() => demo()} className="hidden !px-5 !py-2 sm:inline-flex">Забронировать</Button>
          <button aria-label="Меню" aria-expanded={open} onClick={() => setOpen(!open)} className="rounded-full border border-white/10 p-2 transition hover:bg-white/10 lg:hidden">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden lg:hidden">
            <div className="flex flex-col px-5 pb-5">
              {nav.map(([id, l]) => (
                <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="border-b border-white/5 py-3 text-lg text-white/80">{l}</a>
              ))}
              <Button onClick={() => { setOpen(false); demo() }} className="mt-4">Забронировать</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
