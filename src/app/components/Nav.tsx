import { useEffect, useState, type PointerEvent as ReactPointerEvent } from 'react'

import { site } from '../../data/site'
import { cx } from '../lib/cx'
import { GitHubIcon } from './icons'

// Height of the bar: the features scroll and the section offset use the same value.
const HEADER = 56

const easeNav = 'ease-[cubic-bezier(0.4,0,0.6,1)]'

export function Nav() {
  const [blur, setBlur] = useState(0)
  // The line under "Features". It is drawn by this state, not by :hover,
  // because a touch screen keeps :hover on the button it tapped.
  const [aboutLine, setAboutLine] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setBlur(Math.min(1, Math.max(0, window.scrollY / 90)))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const showAboutLine = (event: ReactPointerEvent) => {
    if (event.pointerType !== 'mouse') return
    setAboutLine(true)
  }
  const hideAboutLine = (event: ReactPointerEvent) => {
    if (event.pointerType !== 'mouse') return
    setAboutLine(false)
  }

  const goAbout = () => {
    const onTouch = window.matchMedia('(hover: none)').matches
    if (onTouch) setAboutLine(true)
    const target = document.getElementById('features')
    if (!target) {
      setAboutLine(false)
      return
    }
    const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - HEADER)
    window.scrollTo({ top, behavior: 'smooth' })
    if (!onTouch) return
    // Take the line away once the move ends on a touch screen.
    let last = window.scrollY
    let still = 0
    const check = window.setInterval(() => {
      const y = window.scrollY
      if (Math.abs(y - top) <= 8) {
        window.clearInterval(check)
        setAboutLine(false)
        return
      }
      still = Math.abs(y - last) <= 1 ? still + 1 : 0
      last = y
      if (still >= 3) {
        window.clearInterval(check)
        setAboutLine(false)
      }
    }, 100)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div
        aria-hidden
        className={cx(
          'pointer-events-none absolute inset-x-0 top-0 h-14 border-b border-line/70 transition-[opacity,backdrop-filter] duration-300',
          'bg-bg/80 backdrop-blur-xl backdrop-saturate-150',
          easeNav,
        )}
        style={{ opacity: blur }}
      />
      <div className="relative mx-auto flex h-14 max-w-[1400px] items-center justify-between px-5 sm:px-8">
        <span className="text-[15px] font-medium tracking-[-0.01em]">
          {site.name}
        </span>
        <nav aria-label="Main" className="flex items-center gap-4">
          <button
            type="button"
            onClick={goAbout}
            onPointerEnter={showAboutLine}
            onPointerLeave={hideAboutLine}
            className={cx(
              'link-line text-[13px] tracking-[-0.01em] transition-colors duration-300 ease-[cubic-bezier(0.4,0,0.6,1)]',
              aboutLine ? 'link-line-on text-fg' : 'text-muted',
            )}
          >
            Features
          </button>
          <a
            href={site.github}
            className="inline-flex h-9 items-center gap-2 rounded-full border border-line bg-bg/60 px-4 text-[13px] font-medium text-muted backdrop-blur transition-colors hover:text-fg"
          >
            <GitHubIcon className="size-4" />
            GitHub
          </a>
        </nav>
      </div>
    </header>
  )
}