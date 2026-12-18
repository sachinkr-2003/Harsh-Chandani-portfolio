import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { contactFooterData, siteConfig } from '../data/portfolioData'
import { NicoAvatar } from './Avatars'
import Reveal from './Reveal'

function getLocalTime() {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: siteConfig.timeZone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date())
  } catch {
    return '23:30'
  }
}

export default function ContactCTA({ onOpenProject }) {
  const [durationIdx, setDurationIdx] = useState(1) // 30 min default
  const [copiedField, setCopiedField] = useState(null)
  const [localTime, setLocalTime] = useState(getLocalTime)

  useEffect(() => {
    const timer = setInterval(() => setLocalTime(getLocalTime()), 30000)
    return () => clearInterval(timer)
  }, [])

  const duration = contactFooterData.durations[durationIdx]

  const handleCopy = (field, value) => {
    navigator.clipboard?.writeText(value).catch(() => {})
    setCopiedField(field)
    setTimeout(() => setCopiedField(null), 1800)
  }

  return (
    <section
      id="contact"
      className="w-full bg-[#0D0D0F] text-white py-16 sm:py-20 overflow-hidden"
    >
      <Reveal>
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Stacked Heading + Copy Email & Phone */}
          <div className="lg:col-span-5">
            <h2 className="text-[clamp(2.4rem,4.5vw,4.1rem)] font-semibold leading-[1.03] tracking-[-0.03em] whitespace-pre-line text-white">
              {contactFooterData.ctaHeading}
            </h2>

            <div className="mt-7 flex flex-wrap gap-2.5">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={() => handleCopy('email', siteConfig.email)}
                className="inline-flex items-center gap-3 rounded-xl bg-[#1A1A1E] hover:bg-[#242429] transition-colors px-4 py-3 text-left cursor-pointer"
              >
                <span className="w-8 h-8 rounded-lg bg-[#27272D] flex items-center justify-center text-sm">
                  {copiedField === 'email' ? '✓' : '✉️'}
                </span>
                <div>
                  <p className="text-[11px] text-neutral-400">
                    {copiedField === 'email'
                      ? 'Email copied!'
                      : contactFooterData.copyLabel}
                  </p>
                  <p className="text-[13px] font-semibold text-white">
                    {siteConfig.email}
                  </p>
                </div>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={() => handleCopy('phone', siteConfig.phone)}
                className="inline-flex items-center gap-3 rounded-xl bg-[#1A1A1E] hover:bg-[#242429] transition-colors px-4 py-3 text-left cursor-pointer"
              >
                <span className="w-8 h-8 rounded-lg bg-[#27272D] flex items-center justify-center text-sm">
                  {copiedField === 'phone' ? '✓' : '📞'}
                </span>
                <div>
                  <p className="text-[11px] text-neutral-400">
                    {copiedField === 'phone'
                      ? 'Phone copied!'
                      : contactFooterData.phoneCopyLabel}
                  </p>
                  <p className="text-[13px] font-semibold text-white tabular-nums">
                    {siteConfig.phone}
                  </p>
                </div>
              </motion.button>
            </div>
          </div>

          {/* Right Interactive Call + Profile Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-8 flex flex-col gap-3">
              {/* Discovery Call Selector Card */}
              <div className="rounded-2xl bg-[#1A1A1E] p-5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-5">
                  <div>
                    <p className="flex items-center gap-1.5 text-[11px] text-neutral-400">
                      <span aria-hidden="true">💬</span>
                      <span>{contactFooterData.introCallLabel}</span>
                    </p>
                    <div className="mt-2 flex items-baseline gap-1.5 overflow-hidden">
                      <AnimatePresence mode="wait">
                        <motion.span
                          key={duration}
                          initial={{ y: 14, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: -14, opacity: 0 }}
                          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                          className="text-[40px] sm:text-[46px] font-semibold tracking-tight leading-none tabular-nums inline-block"
                        >
                          {duration}
                        </motion.span>
                      </AnimatePresence>
                      <span className="text-lg font-medium text-neutral-400">
                        min
                      </span>
                    </div>
                    <div className="mt-2.5 flex items-center gap-1">
                      {contactFooterData.durations.map((d, i) => (
                        <motion.span
                          key={d}
                          animate={{
                            backgroundColor: i <= durationIdx ? '#C4B5FD' : '#3F3F46',
                          }}
                          className="h-1 w-6 rounded-full"
                        />
                      ))}
                    </div>
                  </div>

                  {/* Up/Down Duration Controls */}
                  <div className="flex flex-col gap-1.5">
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      type="button"
                      aria-label="Increase call duration"
                      onClick={() =>
                        setDurationIdx((prev) =>
                          Math.min(prev + 1, contactFooterData.durations.length - 1),
                        )
                      }
                      className="w-7 h-7 rounded-full bg-[#27272D] hover:bg-neutral-700 text-neutral-300 flex items-center justify-center text-xs transition-colors cursor-pointer"
                    >
                      ˄
                    </motion.button>
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      type="button"
                      aria-label="Decrease call duration"
                      onClick={() => setDurationIdx((prev) => Math.max(prev - 1, 0))}
                      className="w-7 h-7 rounded-full bg-[#27272D] hover:bg-neutral-700 text-neutral-300 flex items-center justify-center text-xs transition-colors cursor-pointer"
                    >
                      ˅
                    </motion.button>
                  </div>
                </div>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={onOpenProject}
                  data-cursor="Start Brief ✦"
                  data-cursor-color="#C4B5FD"
                  className="rounded-full bg-white text-[#111111] px-5 py-3 text-[13px] font-medium hover:bg-neutral-200 transition-colors ml-auto sm:ml-0 cursor-pointer"
                >
                  {contactFooterData.bookCallLabel}
                </motion.button>
              </div>

              {/* Indigo Response Time Card */}
              <motion.div
                whileHover={{ y: -2 }}
                className="rounded-2xl bg-[#4338CA] p-5 text-white"
              >
                <p className="flex items-center gap-1.5 text-[11px] text-indigo-200">
                  <span aria-hidden="true">☀️</span>
                  <span className="tabular-nums">{localTime} IST in Hyderabad</span>
                </p>
                <p className="mt-2.5 text-[14px] sm:text-[15px] leading-snug text-indigo-100">
                  {contactFooterData.responseTextBefore}
                  <a
                    href={`tel:${siteConfig.phone.replace(/\s+/g, '')}`}
                    className="font-semibold text-white underline underline-offset-4"
                  >
                    {contactFooterData.responseTextBold}
                  </a>
                </p>
              </motion.div>
            </div>

            {/* Right Lavender Profile Card */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              className="md:col-span-4 rounded-2xl bg-[#C4B5FD] p-4 flex flex-col justify-between min-h-[240px] text-[#312E81]"
            >
              <div className="my-auto flex items-center justify-center pt-2">
                <motion.div
                  whileHover={{ rotate: -4, scale: 1.05 }}
                  className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-[#B19FF9] overflow-hidden flex items-center justify-center p-1"
                >
                  <NicoAvatar className="w-full h-full" />
                </motion.div>
              </div>

              <div className="mt-4 flex items-end justify-between gap-2">
                <div>
                  <p className="text-[13px] font-semibold">
                    {contactFooterData.founderName}
                  </p>
                  <p className="text-[11px] opacity-80">
                    {contactFooterData.founderRole}
                  </p>
                </div>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.12, rotate: 6 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={onOpenProject}
                  aria-label="Start a project with Harsh Chandani"
                  className="w-8 h-8 rounded-full bg-white text-[#111111] flex items-center justify-center text-xs shadow-xs shrink-0 cursor-pointer"
                >
                  ↗
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
