import { AnimatePresence, animate, motion } from 'motion/react'
import { useEffect, useState } from 'react'

import { site } from '../../data/site'

// The browser can refuse session storage (private mode, blocked cookies), so
// a failed read or write must not stop the page.
function readPreloaded() {
  try {
    return sessionStorage.getItem('preloaded')
  } catch {
    return null
  }
}

function markPreloaded() {
  try {
    sessionStorage.setItem('preloaded', '1')
  } catch {
    // No storage: the preloader runs again on the next visit.
  }
}

// A short counted reveal on first visit per tab. Everything is skipped when
// the user prefers reduced motion.
export function Preloader() {
  const [show, setShow] = useState(() => {
    if (typeof window === 'undefined') return false
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    return !readPreloaded()
  })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!show) return
    document.body.style.overflow = 'hidden'
    const controls = animate(0, 100, { duration: 1.1, ease: [0.4, 0, 0.2, 1], onUpdate: (v) => setCount(Math.round(v)) })
    const timer = window.setTimeout(() => {
      setShow(false)
      markPreloaded()
    }, 1500)
    return () => {
      controls.stop()
      window.clearTimeout(timer)
      document.body.style.overflow = ''
    }
  }, [show])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[100] flex items-end justify-between bg-fg p-6 text-bg sm:p-10"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="font-display text-[28px] sm:text-[40px]">
            {site.name}
          </motion.p>
          <p className="font-display tabular-nums text-[80px] leading-none sm:text-[140px]">{count}</p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
