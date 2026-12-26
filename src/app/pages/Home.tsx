import { motion } from 'motion/react'
import { ArrowUpRight, Download, MessageCircle, Palette, Smartphone } from 'lucide-react'
import { GitHubIcon } from '../components/icons'

import { site } from '../../data/site'
import { Lines, Reveal } from '../components/motion'

const ease = [0.22, 1, 0.36, 1] as const

const features = [
  {
    icon: MessageCircle,
    title: 'Your people, your space.',
    body: 'From the daily check-in to the conversation that goes on for hours.',
  },
  {
    icon: Palette,
    title: 'Make it your kind of colorful.',
    body: 'Choose your own app colors and make every conversation feel more like you.',
  },
  {
    icon: Smartphone,
    title: 'Right at home on Android.',
    body: 'A fresh chat experience, ready to go wherever your day takes you.',
  },
]

export function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden">
        <HeroField />
        <div className="relative mx-auto w-full max-w-[1400px] px-5 pb-10 pt-28 sm:px-8 sm:pb-14">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-bg/60 px-3 py-1 text-[12px] font-medium tracking-[0.08em] text-muted backdrop-blur"
          >
            <span className="size-1.5 rounded-full bg-accent" />
            MADE FOR ANDROID
          </motion.p>
          <h1 className="font-display text-[clamp(52px,10vw,156px)]">
            <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
              <motion.span className="block" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 1.1, delay: 0.25, ease }}>
                {site.name}{' '}
              </motion.span>
            </span>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease }}
            className="mt-2 font-display text-[clamp(24px,4vw,44px)] text-muted"
          >
            {site.tagline}
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.7, ease }} className="mt-10 border-t border-fg/15 pt-6">
            <p className="max-w-md text-pretty text-[17px] leading-relaxed text-muted sm:text-[19px]">{site.intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <motion.a
                href={site.github}
                whileHover={{ y: -2 }}
                className="inline-flex h-12 items-center gap-2 rounded-[14px] bg-fg px-6 text-[15px] font-medium text-bg transition-colors hover:bg-[#2b2925]"
              >
                <Download className="size-4" />
                Get on GitHub
              </motion.a>
              <p className="text-[14px] text-muted">Available soon · Android app · Direct APK download</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Phone preview */}
      <section className="w-full border-t border-line">
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24">
          <div className="flex flex-col items-center gap-10 md:flex-row md:items-center md:gap-16">
            <Reveal className="w-full max-w-[260px] shrink-0">
              <PhoneMockup />
            </Reveal>
            <div className="flex flex-col">
              <Lines
                as="h2"
                className="font-display text-balance text-[clamp(32px,5vw,64px)]"
                lines={['Good chats.', 'Great connections.']}
              />
              <Reveal delay={0.2} className="mt-5 max-w-xl text-pretty text-[15px] leading-relaxed text-muted sm:mt-6 sm:text-[17px]">
                <p>Meet InterCon. A fresh space for your everyday conversations, your favorite people, and all the little moments in between.</p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="w-full scroll-mt-14 border-t border-line">
        <div className="mx-auto max-w-[1400px] px-5 py-12 sm:px-8 sm:py-16">
          <Reveal>
            <p className="text-[12px] font-medium tracking-[0.12em] text-faint">FOR THE WAY YOU KEEP IN TOUCH</p>
          </Reveal>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, body }, i) => (
              <Reveal key={title} delay={0.1 * i} className="rounded-[20px] border border-line bg-bg p-6">
                <Icon className="size-6 text-accent" />
                <h3 className="mt-4 font-display text-[22px] leading-tight">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Download */}
      <section id="download" className="w-full scroll-mt-14 border-t border-line">
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24">
          <Lines as="h2" className="font-display text-balance text-[clamp(40px,7vw,96px)]" lines={['Your next hello', 'starts here.']} />
          <Reveal delay={0.2} className="mt-6 max-w-xl text-pretty text-[15px] leading-relaxed text-muted sm:text-[17px]">
            <p>Get InterCon for Android, directly from GitHub.</p>
          </Reveal>
          <Reveal delay={0.3} className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={site.github}
              className="inline-flex h-14 items-center gap-2 rounded-[16px] bg-fg px-7 text-[16px] font-medium text-bg transition-colors hover:bg-[#2b2925]"
            >
              <GitHubIcon className="size-4" />
              View on GitHub
              <ArrowUpRight className="size-4" />
            </a>
            <p className="text-[14px] text-muted">Available soon</p>
          </Reveal>
        </div>
      </section>
    </>
  )
}

function PhoneMockup() {
  const messages = [
    { from: 'them', text: 'Hey! Same place this weekend?' },
    { from: 'me', text: 'You read my mind. Coffee first?' },
    { from: 'them', text: 'Always. The little spot by the park?' },
    { from: 'me', text: 'Wouldn’t miss it.' },
  ]
  return (
    <div className="mx-auto w-full max-w-[260px] rounded-[40px] border border-line bg-fg p-2 shadow-2xl">
      <div className="rounded-[32px] bg-bg p-4">
        <div className="mb-3 flex items-center justify-between text-[11px] text-faint">
          <span>9:41</span>
          <span className="flex items-center gap-1">
            <span className="size-1.5 rounded-full bg-faint" />
            5G
          </span>
        </div>
        <div className="mb-4 flex items-center gap-2 border-b border-line pb-3">
          <div className="flex size-8 items-center justify-center rounded-full bg-accent text-[12px] font-medium text-bg">J</div>
          <div>
            <p className="text-[13px] font-medium">Jamie</p>
            <p className="text-[11px] text-muted">Around for a chat</p>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          {messages.map((m, i) => (
            <div key={i} className={m.from === 'me' ? 'self-end' : 'self-start'}>
              <div
                className={
                  m.from === 'me'
                    ? 'max-w-[80%] rounded-[14px] rounded-br-[4px] bg-fg px-3 py-2 text-[13px] text-bg'
                    : 'max-w-[80%] rounded-[14px] rounded-bl-[4px] bg-surface-2 px-3 py-2 text-[13px] text-fg'
                }
              >
                {m.text}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center gap-2 rounded-full border border-line px-3 py-2 text-[12px] text-faint">
          <span>Say something nice…</span>
        </div>
      </div>
    </div>
  )
}

// Slow colour fields behind the hero: the accent, a coral and a warm peach,
// blurred and drifting, fading into the paper before the intro line. The
// grain keeps it from reading as a flat gradient.
function HeroField() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,#000_60%,transparent_96%)]">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.6, ease }} className="absolute inset-0">
        <div className="round absolute -top-[25%] right-[-12%] h-[95%] w-[70%] animate-drift-a rounded-full bg-[radial-gradient(closest-side,rgb(186_130_74/0.62),transparent)] blur-3xl" />
        <div className="round absolute -top-[10%] left-[-12%] h-[80%] w-[62%] animate-drift-b rounded-full bg-[radial-gradient(closest-side,rgb(201_124_99/0.5),transparent)] blur-3xl" />
        <div className="round absolute top-[22%] left-[32%] h-[70%] w-[56%] animate-drift-c rounded-full bg-[radial-gradient(closest-side,rgb(226_191_146/0.6),transparent)] blur-3xl" />
        <div className="round absolute top-[45%] right-[12%] h-[50%] w-[40%] animate-drift-b rounded-full bg-[radial-gradient(closest-side,rgb(150_156_118/0.45),transparent)] blur-3xl" />
      </motion.div>
      <div className="grain absolute inset-0" />
    </div>
  )
}