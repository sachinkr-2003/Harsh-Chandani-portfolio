import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useMotionValueEvent,
  useScroll,
} from 'framer-motion'
import { useEffect, useState } from 'react'
import { siteConfig } from '../data/portfolioData'
import { NicoAvatar } from './Avatars'

export default function Navbar({ onOpenProject }) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [activeNav, setActiveNav] = useState('home')
  const [notchContext, setNotchContext] = useState(null)
  const [isScrolled, setIsScrolled] = useState(false)

  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 40)
  })

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY + 180
      const contactEl = document.getElementById('contact')
      const newsEl = document.getElementById('news')
      const plansEl = document.getElementById('plans')
      const changedEl = document.getElementById('changed')
      const clientsEl = document.getElementById('clients')
      const skillsEl = document.getElementById('skills')
      const servicesEl = document.getElementById('services')
      const studioEl = document.getElementById('studio')
      const workEl = document.getElementById('work')

      if (contactEl && y >= contactEl.offsetTop) {
        setActiveNav('changed')
        setNotchContext(null)
      } else if (newsEl && y >= newsEl.offsetTop) {
        setActiveNav('skills')
        setNotchContext({ title: 'Certifications', sub: '05 verified' })
      } else if (plansEl && y >= plansEl.offsetTop) {
        setActiveNav('changed')
        setNotchContext({ title: 'Work with me', sub: '4+ yrs experience', icon: '✨' })
      } else if (changedEl && y >= changedEl.offsetTop) {
        setActiveNav('changed')
        setNotchContext({ title: 'Experience', sub: '04 roles' })
      } else if (clientsEl && y >= clientsEl.offsetTop) {
        setActiveNav('skills')
        setNotchContext({ title: 'Brands', sub: 'MyGlamm, Plum, Rediff' })
      } else if (skillsEl && y >= skillsEl.offsetTop) {
        setActiveNav('skills')
        setNotchContext({ title: 'Skills & Tools', sub: '16 platforms' })
      } else if (servicesEl && y >= servicesEl.offsetTop) {
        setActiveNav('skills')
        setNotchContext({ title: 'What I craft', sub: 'Design & Gen AI' })
      } else if (studioEl && y >= studioEl.offsetTop) {
        setActiveNav('skills')
        setNotchContext(null)
      } else if (workEl && y >= workEl.offsetTop) {
        setActiveNav('work')
        setNotchContext({ title: 'Selected Work', sub: '06 projects' })
      } else {
        setActiveNav('home')
        setNotchContext(null)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className="relative w-full">
      {/* Static top corners (clean gap below fixed notch on <640px mobile) */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-[72px] sm:pt-4 pb-2 flex flex-wrap items-center justify-between gap-2"
      >
        <motion.a
          whileHover={{ scale: 1.04 }}
          href="#home"
          className="text-[14px] sm:text-[15px] font-medium text-[#111111] tracking-tight shrink-0"
        >
          {siteConfig.greeting}
        </motion.a>

        <motion.div
          whileHover={{ scale: 1.03 }}
          className="inline-flex items-center gap-2 rounded-full bg-[#DCFCE7] px-3 sm:px-3.5 py-1.5 text-[11px] sm:text-[13px] font-medium text-[#15803D] shrink-0"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22C55E] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#22C55E]" />
          </span>
          <span>{siteConfig.bookingText}</span>
        </motion.div>
      </motion.div>

      {/* Fixed Top Center Dynamic Island Notch */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 z-50 flex items-start justify-center pointer-events-none w-max max-w-[calc(100vw-16px)]">
        <LayoutGroup id="notch-group">
          <motion.svg
            layout
            width="16"
            height="16"
            viewBox="0 0 16 16"
            className="hidden sm:block shrink-0 -mr-px text-[#0E0E10]"
            aria-hidden="true"
          >
            <path d="M16 0H0C8.837 0 16 7.163 16 16V0Z" fill="currentColor" />
          </motion.svg>

          <motion.nav
            layout
            initial={{ y: -48, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              layout: { type: 'spring', stiffness: 360, damping: 32, mass: 0.8 },
              y: { type: 'spring', stiffness: 280, damping: 24 },
              opacity: { duration: 0.3 },
            }}
            aria-label="Primary navigation"
            onMouseEnter={() => setIsExpanded(true)}
            onMouseLeave={() => setIsExpanded(false)}
            onClick={() => setIsExpanded((prev) => !prev)}
            className={`pointer-events-auto bg-[#0E0E10] text-white rounded-b-[20px] px-3 py-2 flex flex-wrap sm:flex-nowrap items-center justify-center gap-2 sm:gap-3 cursor-pointer transition-shadow duration-300 ${
              isScrolled
                ? 'shadow-[0_14px_38px_rgba(0,0,0,0.28)] ring-1 ring-white/10'
                : 'shadow-[0_10px_28px_rgba(0,0,0,0.16)]'
            }`}
          >
            {/* Brand / Live Context */}
            <motion.a
              layout="position"
              href="#home"
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-2 pl-0.5 pr-1 shrink-0"
            >
              <motion.span
                whileHover={{ rotate: -10, scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                className="w-7 h-7 rounded-full bg-[#FCE068] overflow-hidden flex items-center justify-center shrink-0 ring-1 ring-white/15"
              >
                <NicoAvatar className="w-7 h-7" />
              </motion.span>

              <AnimatePresence mode="wait">
                {notchContext && !isExpanded ? (
                  <motion.span
                    key={notchContext.title}
                    initial={{ opacity: 0, y: 6, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -6, filter: 'blur(4px)' }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center gap-1.5 text-[13px] whitespace-nowrap"
                  >
                    {notchContext.icon && (
                      <span aria-hidden="true">{notchContext.icon}</span>
                    )}
                    <span className="font-semibold text-white">
                      {notchContext.title}
                    </span>
                    <span className="hidden sm:inline text-neutral-400 font-normal">
                      {notchContext.sub}
                    </span>
                  </motion.span>
                ) : (
                  <motion.span
                    key="brand"
                    initial={{ opacity: 0, y: 6, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -6, filter: 'blur(4px)' }}
                    transition={{ duration: 0.2 }}
                    className="font-semibold text-[14px] tracking-tight text-white whitespace-nowrap"
                  >
                    {siteConfig.brandName}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.a>

            {/* Compact Wave Dots OR Staggered Expanded Nav Links */}
            <AnimatePresence mode="popLayout" initial={false}>
              {!isExpanded ? (
                <motion.div
                  key="dots"
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.16 }}
                  className="hidden sm:flex items-center gap-2 px-1.5"
                  aria-hidden="true"
                >
                  {siteConfig.navLinks.map((item, idx) => (
                    <motion.span
                      key={item.id}
                      animate={{
                        scale: [1, 1.35, 1],
                        y: [0, -1.5, 0],
                      }}
                      transition={{
                        duration: 2.2,
                        repeat: Infinity,
                        delay: idx * 0.22,
                        ease: 'easeInOut',
                      }}
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: item.dotColor }}
                    />
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  key="links"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className="flex items-center gap-0.5 sm:gap-1 px-0.5 overflow-x-auto"
                >
                  {siteConfig.navLinks.map((item, idx) => {
                    const active = activeNav === item.id
                    return (
                      <motion.a
                        key={item.id}
                        href={item.href}
                        initial={{ opacity: 0, y: -4, scale: 0.92 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 26,
                          delay: idx * 0.035,
                        }}
                        whileHover={{ y: -1 }}
                        onClick={(e) => {
                          e.stopPropagation()
                          setActiveNav(item.id)
                        }}
                        className={`relative rounded-full px-2.5 sm:px-3 py-1.5 text-[12px] sm:text-[13px] font-medium transition-colors whitespace-nowrap inline-flex items-center gap-1.5 ${
                          active ? 'text-white' : 'text-neutral-300 hover:text-white'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="nav-active-pill"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            className="absolute inset-0 rounded-full bg-[#26262B] ring-1 ring-white/10 -z-10"
                          />
                        )}
                        <span
                          className="w-1.5 h-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: item.dotColor }}
                        />
                        <span>{item.label}</span>
                      </motion.a>
                    )
                  })}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Let's talk CTA */}
            <motion.button
              type="button"
              layout="position"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => {
                e.stopPropagation()
                onOpenProject?.()
              }}
              className="bg-white text-[#111111] rounded-full px-3 sm:px-3.5 py-1.5 text-[12px] sm:text-[13px] font-medium inline-flex items-center gap-1.5 hover:bg-neutral-100 transition-colors shrink-0 whitespace-nowrap shadow-xs cursor-pointer"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22C55E] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#22C55E]" />
              </span>
              <span>{siteConfig.ctaLabel}</span>
            </motion.button>
          </motion.nav>

          <motion.svg
            layout
            width="16"
            height="16"
            viewBox="0 0 16 16"
            className="hidden sm:block shrink-0 -ml-px text-[#0E0E10]"
            aria-hidden="true"
          >
            <path d="M0 0H16C7.163 0 0 7.163 0 16V0Z" fill="currentColor" />
          </motion.svg>
        </LayoutGroup>
      </div>
    </header>
  )
}
