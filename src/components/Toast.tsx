import { createContext, useCallback, useContext, useState, ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

const Ctx = createContext<(m?: string) => void>(() => {})
export const useDemo = () => useContext(Ctx)

export function ToastProvider({ children }: { children: ReactNode }) {
  const [msg, setMsg] = useState<string | null>(null)
  const show = useCallback((m = 'Бронирование появится в полной версии сайта') => {
    setMsg(m)
    window.setTimeout(() => setMsg(null), 2800)
  }, [])
  return (
    <Ctx.Provider value={show}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[70] flex justify-center px-4" role="status">
        <AnimatePresence>
          {msg && (
            <motion.div key={msg} initial={{ opacity: 0, y: 20, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12 }}
              className="flex items-center gap-2 rounded-full border border-accent/40 bg-panel/90 px-5 py-3 text-sm shadow-glow backdrop-blur-xl">
              <Sparkles size={16} className="text-accent-soft" />{msg}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Ctx.Provider>
  )
}
