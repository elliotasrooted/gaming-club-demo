import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import { gallery } from '../data/club'
import { Reveal, Section } from './ui'

export function Gallery() {
  const [i, setI] = useState<number | null>(null)
  const step = (d: number) => setI((v) => (v === null ? v : (v + d + gallery.length) % gallery.length))
  useEffect(() => {
    if (i === null) return
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setI(null); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k)
  }, [i])
  return (
    <Section id="gallery" title="Галерея" lead="Нажмите на фото, чтобы открыть его крупно.">
      <div className="grid gap-4 sm:grid-cols-3">
        {gallery.map((g, n) => (
          <Reveal key={g.src} delay={n * 0.08}>
            <button onClick={() => setI(n)} aria-label={`Открыть: ${g.alt}`} className="group relative block w-full overflow-hidden rounded-2xl border border-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-soft">
              <img src={g.src} alt={g.alt} className="aspect-[3/4] w-full object-cover transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 flex items-center justify-center bg-accent/20 opacity-0 backdrop-blur-[2px] transition duration-300 group-hover:opacity-100">
                <Maximize2 className="text-white" />
              </div>
            </button>
          </Reveal>
        ))}
      </div>
      <AnimatePresence>
        {i !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setI(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm" role="dialog" aria-modal="true">
            <motion.img key={i} src={gallery[i].src} alt={gallery[i].alt} onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} className="max-h-[88vh] max-w-full rounded-2xl object-contain shadow-glow" />
            <button aria-label="Закрыть" onClick={() => setI(null)} className="absolute right-4 top-4 rounded-full bg-white/10 p-3 transition hover:bg-white/20"><X size={20} /></button>
            <button aria-label="Назад" onClick={(e) => { e.stopPropagation(); step(-1) }} className="absolute left-3 rounded-full bg-white/10 p-3 transition hover:bg-white/20"><ChevronLeft /></button>
            <button aria-label="Вперёд" onClick={(e) => { e.stopPropagation(); step(1) }} className="absolute right-3 rounded-full bg-white/10 p-3 transition hover:bg-white/20"><ChevronRight /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  )
}
