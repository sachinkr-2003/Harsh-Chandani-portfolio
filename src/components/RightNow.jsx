import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { rightNowData, siteConfig } from '../data/portfolioData'
import Reveal from './Reveal'

function getLocalClockParts() {
  try {
    const now = new Date()
    const timeStr = new Intl.DateTimeFormat('en-GB', {
      timeZone: siteConfig.timeZone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(now)

    const [h, m, s] = timeStr.split(':').map(Number)
    const isOpen = h >= 9 && h < 21

    return {
      display: `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`,
      hourAngle: (h % 12) * 30 + m * 0.5,
      minuteAngle: m * 6,
      secondAngle: s * 6,
      isOpen,
    }
  } catch {
    return {
      display: '23:30',
      hourAngle: 345,
      minuteAngle: 180,
      secondAngle: 0,
      isOpen: false,
    }
  }
}

export default function RightNow() {
  const [selectedId, setSelectedId] = useState('fresh-bus')
  const [slideIdx, setSlideIdx] = useState(0)
  const [clock, setClock] = useState(getLocalClockParts)
  const [imgError, setImgError] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setClock(getLocalClockParts())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const activeHighlight =
    rightNowData.months.find((m) => m.id === selectedId) ?? rightNowData.months[0]
  const currentSlide = rightNowData.deskSlides[slideIdx]

  return (
    <section
      id="right-now"
      className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-16"
    >
      <Reveal>
        {/* Header Row */}
        <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
          <h2 className="text-[clamp(2rem,3.6vw,3.15rem)] font-semibold tracking-[-0.03em] leading-none text-[#111111]">
            {rightNowData.heading}
          </h2>
          <p className="text-[12px] sm:text-[13px] text-[#71717A]">
            {rightNowData.subtitle}
          </p>
        </div>

        {/* Top Yellow Brand & Status Strip */}
        <div className="rounded-2xl bg-[#FCE068] p-3.5 sm:p-4 grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between p-1.5 min-h-[130px]">
            <div className="flex items-start justify-between gap-2">
              <motion.span
                animate={{ rotate: [0, -8, 8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="text-3xl leading-none inline-block"
                aria-hidden="true"
              >
                🎨
              </motion.span>
              <span className="rounded-full bg-white px-3 py-1 text-[11px] font-medium text-[#111111] shadow-xs">
                {rightNowData.availabilityPill}
              </span>
            </div>

            <div className="mt-6">
              <p className="text-[11px] font-medium text-[#713F12]/80">
                {rightNowData.nextSlotLabel}
              </p>
              <AnimatePresence mode="wait">
                <motion.p
                  key={activeHighlight.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="mt-1 text-[17px] sm:text-[20px] font-semibold tracking-tight text-[#3F2E00] leading-snug"
                >
                  {activeHighlight.detail}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          {/* 8 Brand / Highlight Tiles with layoutId spring highlight */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-2">
            {rightNowData.months.map((m) => {
              const isSelected = selectedId === m.id

              return (
                <motion.button
                  key={m.id}
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setSelectedId(m.id)}
                  className={`relative rounded-xl p-3 text-left flex flex-col justify-between min-h-[72px] bg-[#FEF08A] transition-colors cursor-pointer overflow-hidden ${
                    isSelected ? 'text-white' : 'text-[#3F2E00] hover:bg-[#FDE047]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="rightnow-active-tile"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-xl bg-[#423202]"
                    />
                  )}
                  <div className="relative z-10 flex items-center justify-between text-[14px] font-semibold">
                    <span className="truncate">{m.name}</span>
                    <span aria-hidden="true" className="text-[11px]">
                      ↗
                    </span>
                  </div>

                  <div className="relative z-10 flex items-center gap-1.5 text-[11px] mt-3">
                    {isSelected && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
                    )}
                    <span>{m.status}</span>
                  </div>
                </motion.button>
              )
            })}
          </div>
        </div>

        {/* Bottom 2-Column Bento */}
        <div className="mt-3 grid grid-cols-1 lg:grid-cols-12 gap-3">
          {/* Left Sky-Blue Creative Desk Card */}
          <div className="lg:col-span-8 rounded-2xl bg-[#A5D8FF] p-2 grid grid-cols-1 md:grid-cols-12 gap-3 min-h-[300px]">
            <div className="md:col-span-5 relative rounded-xl overflow-hidden bg-[#CBD5E1] min-h-[220px] group">
              {!imgError && (
                <img
                  src={rightNowData.studioImage}
                  alt="Creative workspace"
                  onError={() => setImgError(true)}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              )}
              <div className="relative z-10 h-full flex flex-col justify-between p-3">
                <span className="w-fit rounded-full bg-white px-3 py-1 text-[11px] font-medium text-[#111111] shadow-xs">
                  Design &amp; Gen AI Desk
                </span>
                <span className="self-end rounded-full bg-black/50 backdrop-blur-md px-2.5 py-1 text-[10px] font-medium text-white">
                  4+ yrs
                </span>
              </div>
            </div>

            {/* Interactive Desk Carousel */}
            <div className="md:col-span-7 p-2.5 sm:p-3 flex flex-col justify-between">
              <div className="flex items-start justify-between gap-2">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={currentSlide.icon}
                    initial={{ scale: 0.7, opacity: 0, rotate: -10 }}
                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                    exit={{ scale: 0.7, opacity: 0, rotate: 10 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="text-3xl leading-none inline-block"
                    aria-hidden="true"
                  >
                    {currentSlide.icon}
                  </motion.span>
                </AnimatePresence>

                <div className="flex items-center gap-1.5">
                  {rightNowData.deskSlides.map((s, i) => (
                    <button
                      key={s.index}
                      type="button"
                      onClick={() => setSlideIdx(i)}
                      aria-label={`Slide ${i + 1}`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        i === slideIdx ? 'w-5 bg-[#0C4A6E]' : 'w-2 bg-white/80 hover:bg-white'
                      }`}
                    />
                  ))}
                  <motion.button
                    whileHover={{ scale: 1.06 }}
                    whileTap={{ scale: 0.94 }}
                    type="button"
                    onClick={() =>
                      setSlideIdx((prev) => (prev + 1) % rightNowData.deskSlides.length)
                    }
                    title="Click to cycle creative focus"
                    className="ml-1 rounded-full bg-white px-3 py-1 text-[11px] font-medium text-[#111111] shadow-xs hover:bg-neutral-100 transition-colors cursor-pointer tabular-nums"
                  >
                    {currentSlide.index} →
                  </motion.button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.index}
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.22 }}
                  className="my-5"
                >
                  <p className="text-[12px] text-[#075985]">Current focus</p>
                  <h3 className="mt-1 text-[22px] sm:text-[26px] font-semibold tracking-tight leading-[1.15] text-[#0C4A6E]">
                    {currentSlide.title}
                  </h3>
                </motion.div>
              </AnimatePresence>

              <div className="rounded-xl bg-white p-3.5 text-[12px] text-[#111111] shadow-xs flex flex-col gap-2.5">
                <div className="flex items-center gap-2">
                  <span aria-hidden="true">✨</span>
                  <span className="font-medium">{currentSlide.step}</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2 text-neutral-600">
                    <span aria-hidden="true">🎯</span>
                    <span>{currentSlide.week}</span>
                  </span>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 6 }).map((_, idx) => (
                      <motion.span
                        key={idx}
                        animate={{
                          scale: idx < currentSlide.dotsFilled ? 1 : 0.85,
                        }}
                        className={`w-2 h-2 rounded-full transition-colors ${
                          idx < currentSlide.dotsFilled
                            ? 'bg-[#0C4A6E]'
                            : 'bg-neutral-200'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Black Live Clock Card */}
          <div className="lg:col-span-4 rounded-2xl bg-[#0D0D0F] text-white p-3 flex flex-col justify-between min-h-[300px]">
            <div className="p-2 flex items-start justify-between">
              <svg width="46" height="46" viewBox="0 0 46 46" aria-hidden="true">
                <circle cx="23" cy="23" r="21" fill="#D4D4D8" stroke="#52525B" strokeWidth="2.5" />
                <line
                  x1="23"
                  y1="23"
                  x2="23"
                  y2="13"
                  stroke="#18181B"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  transform={`rotate(${clock.hourAngle} 23 23)`}
                />
                <line
                  x1="23"
                  y1="23"
                  x2="23"
                  y2="8"
                  stroke="#18181B"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  transform={`rotate(${clock.minuteAngle} 23 23)`}
                />
                <line
                  x1="23"
                  y1="25"
                  x2="23"
                  y2="7"
                  stroke="#EF4444"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  transform={`rotate(${clock.secondAngle} 23 23)`}
                />
                <circle cx="23" cy="23" r="2" fill="#18181B" />
              </svg>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-medium text-[#111111]">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    clock.isOpen ? 'bg-[#22C55E] animate-pulse' : 'bg-neutral-400'
                  }`}
                />
                <span>{clock.isOpen ? 'Available' : 'IST'}</span>
              </span>
            </div>

            <div className="px-2 my-3">
              <p className="text-[12px] text-neutral-400">Hyderabad (IST)</p>
              <p className="mt-1 text-[44px] sm:text-[52px] font-semibold tracking-tight leading-none tabular-nums">
                {clock.display}
              </p>
            </div>

            <div className="rounded-xl bg-white text-[#111111] p-3.5 text-[12px] flex flex-col gap-2">
              <div className="flex items-center gap-2.5">
                <span aria-hidden="true">📍</span>
                <span className="font-medium">Willing to Relocate: Yes</span>
              </div>
              <div className="flex items-center gap-2.5 text-neutral-600">
                <span aria-hidden="true">🗣️</span>
                <span>English, Hindi, Punjabi, Sindhi</span>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
