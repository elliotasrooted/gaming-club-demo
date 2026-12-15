import { CircuitBoard, Cpu, Headphones, Keyboard, LucideIcon, MemoryStick, Monitor, Mouse } from 'lucide-react'
import { SpecKey, zones } from '../data/club'
import { Reveal, Section } from './ui'

const rows: [SpecKey, LucideIcon, string][] = [
  ['cpu', Cpu, 'Процессор'], ['gpu', CircuitBoard, 'Видеокарта'], ['ram', MemoryStick, 'Память'], ['monitor', Monitor, 'Монитор'],
  ['mouse', Mouse, 'Мышь'], ['keyboard', Keyboard, 'Клавиатура'], ['audio', Headphones, 'Звук'],
]

export function Equipment() {
  return (
    <Section id="equipment" title="Оборудование" lead="Характеристики компьютеров в каждой зоне.">
      <div className="grid gap-6 lg:grid-cols-3">
        {zones.map((z, i) => (
          <Reveal key={z.id} delay={i * 0.08}>
            <div className="h-full rounded-3xl border border-white/10 bg-panel/80 p-6 backdrop-blur transition duration-300 hover:border-white/25">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: z.color, boxShadow: `0 0 12px ${z.color}` }} />
                <h3 className="font-display text-lg font-semibold">{z.name}</h3>
              </div>
              <ul className="space-y-1">
                {rows.map(([k, I, l]) => (
                  <li key={k} className="flex items-center gap-3 rounded-xl px-2 py-2.5 transition hover:bg-white/5">
                    <I size={18} className="shrink-0 text-accent-soft" />
                    <div className="min-w-0"><div className="text-xs text-white/45">{l}</div><div className="text-sm font-semibold">{z.specs[k]}</div></div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
