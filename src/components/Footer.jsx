import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { contactFooterData, siteConfig } from '../data/portfolioData'
import { PixelTree } from './Plans'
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

export default function Footer() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [localTime, setLocalTime] = useState(getLocalTime)

  useEffect(() => {
    const timer = setInterval(() => setLocalTime(getLocalTime()), 30000)
    return () => clearInterval(timer)
  }, [])

  const handleQuickPing = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setSent(true)
    setEmail('')
    setTimeout(() => setSent(false), 3000)
  }

  return (
    <footer className="bg-white pt-4 pb-3">
      <Reveal>
        {/* Top 4-Card Bento Row */}
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-3">
          {/* Yellow Portfolio & Connect Card */}
          <div className="md:col-span-6 rounded-2xl bg-[#FCE068] p-5 sm:p-6 relative overflow-hidden flex flex-col justify-between min-h-[225px]">
            <div className="relative z-10 max-w-[360px]">
              <p className="flex items-center gap-1.5 text-[11px] font-medium text-[#6B4F00]">
                <span aria-hidden="true">✨</span>
                <span>Portfolio &amp; Inquiries</span>
              </p>
              <h3 className="mt-2.5 text-[24px] sm:text-[28px] font-semibold tracking-tight leading-[1.1] text-[#3F2E00] whitespace-pre-line">
                {contactFooterData.newsletterHeading}
              </h3>

              <form
                onSubmit={handleQuickPing}
                className="mt-4 rounded-full bg-[#EAB308]/45 p-1 pl-4 flex items-center justify-between gap-2 max-w-[330px]"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={contactFooterData.newsletterPlaceholder}
                  aria-label="Your email for project inquiry"
                  className="bg-transparent text-[12px] text-[#3F2E00] placeholder:text-[#713F12]/70 focus:outline-none w-full min-w-0"
                />
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  type="submit"
                  className="rounded-full bg-white text-[#111111] px-4 py-2 text-[11px] font-medium shadow-xs hover:bg-neutral-100 transition-colors shrink-0 cursor-pointer"
                >
                  {sent ? 'Saved ✓' : 'Connect'}
                </motion.button>
              </form>

              <p className="mt-2.5 text-[10px] text-[#6B4F00]/80">
                {contactFooterData.newsletterNote}
              </p>
            </div>

            <div className="hidden sm:block absolute -bottom-2 right-2 sm:right-4 pointer-events-none">
              <PixelTree variant="golden" />
            </div>
          </div>

          {/* Pages Card */}
          <div className="md:col-span-2 rounded-2xl bg-[#F4F4F5] p-5 flex flex-col justify-between min-h-[190px]">
            <p className="flex items-center gap-1.5 text-[11px] font-medium text-[#71717A]">
              <span aria-hidden="true">📄</span>
              <span>Sections</span>
            </p>

            <ul className="mt-8 flex flex-col gap-1.5 text-[14px] font-medium text-[#111111]">
              {contactFooterData.pages.map((page) => (
                <li key={page.label}>
                  <a
                    href={page.href}
                    className={`inline-flex items-start gap-1 hover:opacity-70 transition-opacity ${
                      page.active ? 'underline underline-offset-4' : ''
                    }`}
                  >
                    <span>{page.label}</span>
                    {page.count && (
                      <span className="text-[10px] text-[#71717A] tabular-nums">
                        {page.count}
                      </span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Card */}
          <div className="md:col-span-2 rounded-2xl bg-[#F4F4F5] p-5 flex flex-col justify-between min-h-[190px]">
            <p className="flex items-center gap-1.5 text-[11px] font-medium text-[#71717A]">
              <span aria-hidden="true">🌐</span>
              <span>Connect</span>
            </p>

            <ul className="mt-8 flex flex-col gap-1.5 text-[14px] font-medium text-[#111111]">
              {contactFooterData.socials.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="inline-flex items-center gap-1 hover:opacity-70 transition-opacity"
                  >
                    <span>{item.label}</span>
                    <span aria-hidden="true" className="text-[11px] text-[#71717A]">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Location Card */}
          <div className="md:col-span-2 rounded-2xl bg-[#F4F4F5] p-5 flex flex-col justify-between min-h-[190px]">
            <p className="flex items-center gap-1.5 text-[11px] font-medium text-[#71717A]">
              <span aria-hidden="true">📍</span>
              <span>Location</span>
            </p>

            <div className="mt-8 flex flex-col gap-3">
              <p className="text-[14px] font-medium text-[#111111] leading-snug whitespace-pre-line">
                {contactFooterData.address}
              </p>
              <div className="text-[12px] text-[#52525B] flex flex-col gap-0.5">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-[#111111] truncate"
                >
                  {siteConfig.email}
                </a>
                <a
                  href={`tel:${siteConfig.phone.replace(/\s+/g, '')}`}
                  className="hover:text-[#111111]"
                >
                  {contactFooterData.phone}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Giant Lavender Wordmark Banner */}
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 mt-3">
          <div className="rounded-2xl bg-[#C4B5FD] p-5 sm:p-8 flex flex-col justify-between min-h-[260px] sm:min-h-[340px] overflow-hidden">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 my-auto">
              {/* Animated Giant harsh™ wordmark */}
              <motion.div
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ type: 'spring', stiffness: 190, damping: 24 }}
                className="flex items-start select-none leading-[0.82]"
              >
                <span className="text-[clamp(4.4rem,17vw,14.5rem)] font-bold tracking-[-0.055em] text-[#3730A3]">
                  harsh
                </span>
                <span className="text-[clamp(1.1rem,3vw,2.6rem)] font-bold tracking-tight text-[#A594F9] mt-2 sm:mt-4 ml-1">
                  TM
                </span>
              </motion.div>

              {/* Right Availability Pill + Tagline */}
              <div className="flex flex-col lg:items-end gap-3 pb-2 shrink-0">
                <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[11px] sm:text-[12px] font-medium text-[#111111] shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
                  <span>{siteConfig.bookingText}</span>
                </span>
                <p className="text-[13px] text-[#3730A3] leading-snug lg:text-right whitespace-pre-line">
                  {contactFooterData.tagline}
                </p>
              </div>
            </div>

            {/* Bottom Legal Row */}
            <div className="mt-8 pt-2 flex flex-wrap items-center justify-between gap-4 text-[11px] text-[#3730A3]">
              <span>{contactFooterData.copyright}</span>

              <div className="flex flex-wrap items-center gap-4 ml-auto">
                <span className="tabular-nums">Hyderabad {localTime} IST</span>
                {contactFooterData.legalLinks.map((link) => (
                  <a
                    key={link}
                    href={link === 'Design' ? '#services' : link === 'Gen AI' ? '#studio' : '#work'}
                    className="hover:underline underline-offset-4"
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </footer>
  )
}
