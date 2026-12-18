import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { heroData, siteConfig } from '../data/portfolioData'
import { NicoAvatar } from './Avatars'

function getLocalClock() {
  try {
    const now = new Date()
    const timeStr = new Intl.DateTimeFormat('en-GB', {
      timeZone: siteConfig.timeZone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(now)

    const hourNum = Number(timeStr.split(':')[0])
    const isOpen = hourNum >= 9 && hourNum < 21

    return {
      time: timeStr,
      status: isOpen ? 'Available' : 'IST',
    }
  } catch {
    return { time: '19:46', status: 'IST' }
  }
}

const tileVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.92 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 280,
      damping: 22,
      delay: 0.045 * i,
    },
  }),
}

export default function Hero({ onOpenProject }) {
  const [clock, setClock] = useState(getLocalClock)
  const [copied, setCopied] = useState(false)
  const [spinExclam, setSpinExclam] = useState(0)
  const [spinAt, setSpinAt] = useState(0)
  const [spinAmp, setSpinAmp] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setClock(getLocalClock())
    }, 30000)
    return () => clearInterval(timer)
  }, [])

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(siteConfig.email).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <section
      id="home"
      className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-14 pb-5 flex flex-col justify-between min-h-[calc(100vh-88px)] sm:min-h-[calc(100vh-58px)]"
    >
      {/* Ultra-subtle ambient pastel glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 right-0 w-80 h-80 rounded-full bg-[#C4B5FD]/15 blur-3xl -z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 -left-10 w-72 h-72 rounded-full bg-[#FCE068]/20 blur-3xl -z-10"
      />

      {/* Top white breathing room matching reference */}
      <div className="hidden sm:block flex-1 min-h-[40px] lg:min-h-[76px]" />

      {/* Main Hero Word-Tile Block */}
      <div className="my-auto py-4">
        {/* Top Block: 2-row tall Yellow Avatar on Left + Row 1 & Row 2 on Right */}
        <div className="flex flex-col sm:flex-row sm:items-stretch gap-2.5 sm:gap-3.5">
          {/* Tall Square Yellow Avatar Tile spanning Row 1 + Row 2 */}
          <motion.div
            custom={0}
            variants={tileVariants}
            initial="hidden"
            animate="visible"
            whileHover={{ rotate: -3, scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            data-cursor="Harsh Chandani ✦"
            data-cursor-color="#FCE068"
            className="w-[104px] h-[104px] sm:w-[156px] sm:h-auto lg:w-[190px] rounded-2xl sm:rounded-[22px] bg-[#FCE068] flex items-end justify-center overflow-hidden p-2 shrink-0 shadow-[inset_0_0_0_1px_rgba(0,0,0,0.03)] cursor-pointer"
          >
            <NicoAvatar className="w-full h-full max-h-[178px]" />
          </motion.div>

          {/* Right side: Row 1 + Row 2 stacked */}
          <div className="flex flex-col justify-between gap-2.5 sm:gap-3.5 flex-1 min-w-0">
            {/* Row 1 */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <motion.div
                custom={1}
                variants={tileVariants}
                initial="hidden"
                animate="visible"
                whileHover={{ y: -4, scale: 1.02 }}
                onMouseEnter={() => setSpinExclam((prev) => prev + 360)}
                className="bg-[#F4F4F5] hover:bg-[#ECECEF] transition-colors rounded-2xl sm:rounded-[20px] px-4 sm:px-6 lg:px-7 py-2.5 sm:py-3.5 lg:py-4 text-[clamp(2rem,4.9vw,4.35rem)] font-medium leading-[1.04] tracking-[-0.03em] text-[#111111] cursor-default"
              >
                Graph
                <motion.span
                  animate={{ rotate: spinExclam }}
                  transition={{ type: 'spring', stiffness: 210, damping: 14 }}
                  onMouseEnter={(e) => {
                    e.stopPropagation()
                    setSpinExclam((prev) => prev + 360)
                  }}
                  className="inline-block origin-center text-[#8B5CF6]"
                >
                  !
                </motion.span>
                cs,
              </motion.div>

              <motion.div
                custom={2}
                variants={tileVariants}
                initial="hidden"
                animate="visible"
                whileHover={{ y: -4, scale: 1.02 }}
                onMouseEnter={() => setSpinAt((prev) => prev + 360)}
                className="bg-[#F4F4F5] hover:bg-[#ECECEF] transition-colors rounded-2xl sm:rounded-[20px] px-4 sm:px-6 lg:px-7 py-2.5 sm:py-3.5 lg:py-4 text-[clamp(2rem,4.9vw,4.35rem)] font-medium leading-[1.04] tracking-[-0.03em] text-[#111111] cursor-default"
              >
                AI v
                <motion.span
                  animate={{ rotate: spinAt }}
                  transition={{ type: 'spring', stiffness: 210, damping: 14 }}
                  onMouseEnter={(e) => {
                    e.stopPropagation()
                    setSpinAt((prev) => prev + 360)
                  }}
                  className="inline-block origin-center text-[#DB2777]"
                >
                  @
                </motion.span>
                deos
              </motion.div>
            </div>

            {/* Row 2 */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <motion.div
                custom={3}
                variants={tileVariants}
                initial="hidden"
                animate="visible"
                whileHover={{ scale: 1.08, y: -3 }}
                onMouseEnter={() => setSpinAmp((prev) => prev + 360)}
                className="bg-[#C4B5FD] text-[#3B0764] rounded-xl sm:rounded-[16px] px-3.5 sm:px-5 py-2 sm:py-3 text-[clamp(1.35rem,2.6vw,2.35rem)] font-medium leading-none tracking-[-0.02em] cursor-default"
              >
                <motion.span
                  animate={{ rotate: spinAmp }}
                  transition={{ type: 'spring', stiffness: 210, damping: 14 }}
                  className="inline-block origin-center"
                >
                  &amp;
                </motion.span>
              </motion.div>

              <motion.div
                custom={4}
                variants={tileVariants}
                initial="hidden"
                animate="visible"
                whileHover={{ y: -4, scale: 1.02 }}
                className="bg-[#F4F4F5] hover:bg-[#ECECEF] transition-colors rounded-2xl sm:rounded-[20px] px-4 sm:px-6 lg:px-7 py-2.5 sm:py-3.5 lg:py-4 text-[clamp(2rem,4.9vw,4.35rem)] font-medium leading-[1.04] tracking-[-0.03em] text-[#111111] cursor-default"
              >
                banners
              </motion.div>

              <motion.div
                custom={5}
                variants={tileVariants}
                initial="hidden"
                animate="visible"
                whileHover={{ rotate: -3, scale: 1.06 }}
                className="bg-[#F9A8D4] text-[#831843] rounded-xl sm:rounded-[16px] px-3.5 sm:px-5 py-2 sm:py-3 text-[clamp(1.35rem,2.6vw,2.35rem)] font-medium leading-none tracking-[-0.02em] cursor-default"
              >
                for
              </motion.div>

              <motion.div
                custom={6}
                variants={tileVariants}
                initial="hidden"
                animate="visible"
                whileHover={{ y: -4, scale: 1.02 }}
                className="bg-[#F4F4F5] hover:bg-[#ECECEF] transition-colors rounded-2xl sm:rounded-[20px] px-4 sm:px-6 lg:px-7 py-2.5 sm:py-3.5 lg:py-4 text-[clamp(2rem,4.9vw,4.35rem)] font-medium leading-[1.04] tracking-[-0.03em] text-[#111111] cursor-default"
              >
                brands,
              </motion.div>
            </div>
          </div>
        </div>

        {/* Row 3: Left word tiles + Right CTA Buttons */}
        <div className="mt-2.5 sm:mt-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <motion.div
              custom={7}
              variants={tileVariants}
              initial="hidden"
              animate="visible"
              whileHover={{ y: -4, scale: 1.02 }}
              className="bg-[#F4F4F5] hover:bg-[#ECECEF] transition-colors rounded-2xl sm:rounded-[20px] px-4 sm:px-6 lg:px-7 py-2.5 sm:py-3.5 lg:py-4 text-[clamp(2rem,4.9vw,4.35rem)] font-medium leading-[1.04] tracking-[-0.03em] text-[#111111] cursor-default"
            >
              social
            </motion.div>

            <motion.div
              custom={8}
              variants={tileVariants}
              initial="hidden"
              animate="visible"
              whileHover={{ rotate: 3, scale: 1.06 }}
              className="bg-[#FCE068] text-[#422006] rounded-xl sm:rounded-[16px] px-3.5 sm:px-5 py-2 sm:py-3 text-[clamp(1.35rem,2.6vw,2.35rem)] font-medium leading-none tracking-[-0.02em] cursor-default"
            >
              and
            </motion.div>

            <motion.div
              custom={9}
              variants={tileVariants}
              initial="hidden"
              animate="visible"
              whileHover={{ y: -4, scale: 1.02 }}
              className="bg-[#F4F4F5] hover:bg-[#ECECEF] transition-colors rounded-2xl sm:rounded-[20px] px-4 sm:px-6 lg:px-7 py-2.5 sm:py-3.5 lg:py-4 text-[clamp(2rem,4.9vw,4.35rem)] font-medium leading-[1.04] tracking-[-0.03em] text-[#111111] cursor-default"
            >
              campaigns.
            </motion.div>
          </div>

          {/* Right CTA Cluster matching screenshot */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, type: 'spring', stiffness: 240, damping: 22 }}
            className="flex flex-wrap items-center gap-2 ml-auto self-end"
          >
            <motion.a
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.96 }}
              href="#work"
              className="bg-[#0D0D0F] text-white rounded-full px-6 py-3 text-[13px] sm:text-[14px] font-medium hover:bg-neutral-800 transition-colors"
            >
              {heroData.primaryCta}
            </motion.a>
            <motion.button
              type="button"
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.96 }}
              onClick={onOpenProject}
              data-cursor="Open Brief ✦"
              data-cursor-color="#C4B5FD"
              className="bg-[#F4F4F5] text-[#111111] rounded-full px-6 py-3 text-[13px] sm:text-[14px] font-medium hover:bg-neutral-200 transition-colors cursor-pointer"
            >
              {heroData.secondaryCta}
            </motion.button>
          </motion.div>
        </div>

        {/* Floating circular PDF / Folio icon right aligned above bottom bar */}
        <div className="mt-3 flex justify-end">
          <motion.a
            whileHover={{ scale: 1.12, rotate: -6 }}
            whileTap={{ scale: 0.94 }}
            href={siteConfig.canvaPortfolioUrl}
            target="_blank"
            rel="noreferrer"
            title="Open Canva Portfolio"
            aria-label="Open Canva Portfolio"
            className="w-9 h-9 rounded-full border border-neutral-200 bg-white flex items-center justify-center shadow-xs"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 4.5c-.6 0-1.1.4-1.2 1-.3 1.5.5 3.6 1.8 5.9-1.1 2.4-2.5 5-3.8 6.8-.9.4-3.3 1.3-3.7 2.4-.2.6.2 1.2.8 1.4 1.1.3 2.5-.8 3.9-2.8 1.6-.6 3.5-1.1 5.2-1.4 1.3.9 2.5 1.4 3.3 1.2.7-.2 1.1-.8 1-1.5-.2-1-1.6-1.4-3.3-1.2-1.1-.9-2.2-2.2-3.1-3.7.7-1.9 1.2-3.7 1.1-5.1 0-1.8-.9-3-2-3Z"
                stroke="#E11D48"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.a>
        </div>
      </div>

      {/* Bottom 4-column Metadata Bar */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.45 }}
        className="pt-4 pb-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 text-[12px] sm:text-[13px] items-center"
      >
        <div className="flex items-center gap-2">
          <span className="text-[#8A8A8E]">Base</span>
          <span className="text-[#111111] font-medium truncate">
            {siteConfig.studioAddress}
          </span>
        </div>

        <div className="flex items-center gap-2 lg:justify-center">
          <span className="text-[#8A8A8E]">Local time</span>
          <span className="text-[#111111] font-medium tabular-nums">
            {clock.time}
          </span>
          <span className="text-[#8A8A8E]">{clock.status}</span>
        </div>

        <div className="flex items-center gap-2 lg:justify-center">
          <span className="text-[#8A8A8E]">Latest</span>
          <a
            href="#changed"
            className="text-[#111111] font-medium hover:underline underline-offset-4 truncate"
          >
            {siteConfig.latestLabel}
          </a>
        </div>

        <div className="flex items-center gap-2 lg:justify-end">
          <span className="text-[#8A8A8E]">Mail</span>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="text-[#111111] font-medium hover:underline underline-offset-4 cursor-pointer truncate"
          >
            {copied ? 'Copied!' : siteConfig.email}
          </button>
        </div>
      </motion.div>
    </section>
  )
}
