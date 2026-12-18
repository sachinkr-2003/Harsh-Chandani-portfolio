import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { siteConfig } from '../data/portfolioData'
import { NicoAvatar } from './Avatars'

const needOptions = [
  { id: 'identity', emoji: '🎨', label: 'Identity' },
  { id: 'ai-videos', emoji: '🎬', label: 'AI Videos' },
  { id: 'banners', emoji: '🖼️', label: 'Banners' },
  { id: 'social', emoji: '📲', label: 'Social Media' },
  { id: 'campaign', emoji: '📣', label: 'Campaign' },
  { id: 'unsure', emoji: '🤔', label: 'Not sure yet' },
]

const budgetOptions = ['Under 10k', '10–25k', '25–50k', '50k+']
const monthOptions = ['Jan', 'Feb', 'Apr', 'May', 'Jun']

export default function StartProjectModal({ isOpen, onClose }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [brand, setBrand] = useState('')
  const [needs, setNeeds] = useState([])
  const [budget, setBudget] = useState('')
  const [startMonth, setStartMonth] = useState('Apr')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (!isOpen) return

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKey)
    }
  }, [isOpen, onClose])

  const toggleNeed = (label) => {
    setNeeds((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label],
    )
  }

  const isReady = Boolean(name.trim() && email.trim() && message.trim())

  const getSubmitLabel = () => {
    if (submitted) return 'Brief prepared — opening mail client ✓'
    if (!name.trim()) return 'Add your name'
    if (!email.trim()) return 'Add your email'
    if (!message.trim()) return 'Add a short brief'
    return 'Send project brief ↗'
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!isReady) return

    const subject = encodeURIComponent(
      `New Project Brief from ${name.trim()}${brand ? ` (${brand.trim()})` : ''}`,
    )
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nBrand: ${brand || 'N/A'}\nNeeds: ${
        needs.length ? needs.join(', ') : 'Not specified'
      }\nBudget: ${budget || 'Not specified'}\nTarget Start: ${startMonth}\n\nBrief:\n${message}`,
    )

    setSubmitted(true)
    window.open(`mailto:${siteConfig.email}?subject=${subject}&body=${body}`, '_blank')
    setTimeout(() => setSubmitted(false), 3500)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[120] bg-black/50 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Start a project brief"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[980px] rounded-2xl sm:rounded-3xl overflow-hidden bg-[#0E0E10] shadow-[0_32px_90px_rgba(0,0,0,0.45)] border border-white/10 my-auto"
          >
            {/* Top Modal Navbar Bar */}
            <div className="bg-[#0E0E10] text-white px-4 py-2 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-full bg-[#FCE068] overflow-hidden flex items-center justify-center shrink-0">
                  <NicoAvatar className="w-7 h-7" />
                </span>
                <span className="text-[14px] font-semibold tracking-tight">
                  {siteConfig.brandName}
                </span>
              </div>

              <div className="hidden md:flex items-center gap-1">
                {siteConfig.navLinks.map((item, idx) => (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={onClose}
                    className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                      idx === 0
                        ? 'bg-[#26262B] text-white'
                        : 'text-neutral-300 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={onClose}
                className="rounded-full bg-white text-[#111111] px-4 py-1.5 text-[12px] sm:text-[13px] font-medium hover:bg-neutral-200 transition-colors cursor-pointer"
              >
                Close
              </motion.button>
            </div>

            {/* 2-Column Split Body */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Lavender Live Brief Preview */}
              <div className="lg:col-span-5 bg-[#C4B5FD] p-4 sm:p-5 flex flex-col justify-between relative overflow-hidden">
                {/* Watermark wordmark in background */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute -bottom-7 -left-2 text-[108px] sm:text-[132px] font-bold tracking-[-0.06em] text-[#B09EFB] leading-none opacity-65"
                >
                  harsh
                </span>

                <div className="relative z-10">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-[11px] font-medium text-[#111111] shadow-xs">
                    <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
                    <span>{siteConfig.bookingText}</span>
                  </span>
                </div>

                {/* Live Updating Brief Card */}
                <div className="relative z-10 my-3.5 rounded-2xl bg-white p-3.5 sm:p-4 shadow-[0_14px_34px_rgba(49,46,129,0.14)]">
                  <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-neutral-100">
                    <div className="flex items-center gap-2.5">
                      <span className="w-8 h-8 rounded-full bg-[#FCE068] overflow-hidden shrink-0">
                        <NicoAvatar className="w-8 h-8" />
                      </span>
                      <div>
                        <p className="text-[12px] font-semibold text-[#111111] leading-tight">
                          {siteConfig.brandName}
                        </p>
                        <p className="text-[10px] text-neutral-500">
                          New project brief
                        </p>
                      </div>
                    </div>

                    <motion.span
                      layout
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-medium transition-colors ${
                        isReady
                          ? 'bg-[#DCFCE7] text-[#15803D]'
                          : 'bg-[#F4F4F5] text-neutral-500'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          isReady ? 'bg-[#22C55E]' : 'bg-neutral-300'
                        }`}
                      />
                      <span>{isReady ? 'Ready' : 'Draft'}</span>
                    </motion.span>
                  </div>

                  {/* Live Preview Fields */}
                  <div className="mt-3 flex flex-col gap-2 text-[11px]">
                    <div className="grid grid-cols-[54px_1fr] items-center gap-2">
                      <span className="text-neutral-500">From</span>
                      {name.trim() ? (
                        <span className="font-medium text-[#111111] truncate">
                          {name}
                        </span>
                      ) : (
                        <span className="h-2.5 rounded-full bg-neutral-100 w-full" />
                      )}
                    </div>

                    <div className="grid grid-cols-[54px_1fr] items-center gap-2">
                      <span className="text-neutral-500">Email</span>
                      {email.trim() ? (
                        <span className="font-medium text-[#111111] truncate">
                          {email}
                        </span>
                      ) : (
                        <span className="h-2.5 rounded-full bg-neutral-100 w-full" />
                      )}
                    </div>

                    <div className="grid grid-cols-[54px_1fr] items-center gap-2">
                      <span className="text-neutral-500">Brand</span>
                      {brand.trim() ? (
                        <span className="font-medium text-[#111111] truncate">
                          {brand}
                        </span>
                      ) : (
                        <span className="h-2.5 rounded-full bg-neutral-100 w-full" />
                      )}
                    </div>

                    <div className="grid grid-cols-[54px_1fr] items-center gap-2">
                      <span className="text-neutral-500">Needs</span>
                      {needs.length > 0 ? (
                        <span className="font-medium text-[#3730A3] truncate">
                          {needs.join(', ')}
                        </span>
                      ) : (
                        <span className="h-2.5 rounded-full bg-neutral-100 w-24" />
                      )}
                    </div>

                    <div className="grid grid-cols-[54px_1fr] items-center gap-2">
                      <span className="text-neutral-500">Budget</span>
                      {budget ? (
                        <span className="font-medium text-[#111111]">
                          {budget}
                        </span>
                      ) : (
                        <span className="h-2.5 rounded-full bg-neutral-100 w-16" />
                      )}
                    </div>

                    <div className="grid grid-cols-[54px_1fr] items-center gap-2">
                      <span className="text-neutral-500">Start</span>
                      <span className="inline-flex w-fit rounded-full border border-neutral-200 px-2.5 py-0.5 text-[11px] font-medium text-[#111111]">
                        {startMonth}
                      </span>
                    </div>
                  </div>

                  {/* Live Message Preview Box */}
                  <div className="mt-3 rounded-xl bg-[#F4F4F5] p-2.5 text-[11px] text-neutral-500 min-h-[46px] line-clamp-2 leading-relaxed">
                    {message.trim()
                      ? message
                      : 'What should people remember about the brand?'}
                  </div>
                </div>

                {/* Bottom Contact Pills */}
                <div className="relative z-10 flex flex-wrap items-center gap-2">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="rounded-full bg-white px-3 py-1.5 text-[11px] font-medium text-[#111111] shadow-xs hover:bg-neutral-100 transition-colors"
                  >
                    {siteConfig.email}
                  </a>
                  <a
                    href={`tel:${siteConfig.phone.replace(/\s+/g, '')}`}
                    className="rounded-full bg-white px-3 py-1.5 text-[11px] font-medium text-[#111111] shadow-xs hover:bg-neutral-100 transition-colors"
                  >
                    {siteConfig.phone}
                  </a>
                </div>
              </div>

              {/* Right White Interactive Form */}
              <form
                onSubmit={handleSubmit}
                className="lg:col-span-7 bg-white p-4 sm:p-5 flex flex-col justify-between gap-3"
              >
                <div>
                  <h2 className="text-[26px] sm:text-[30px] font-semibold tracking-tight leading-none text-[#111111]">
                    Start a project
                  </h2>
                  <p className="mt-1.5 text-[12px] text-[#71717A]">
                    We answer within two working days.
                  </p>

                  {/* Name, Email, Brand Row */}
                  <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <label className="rounded-xl bg-[#F4F4F5] px-3 py-2 focus-within:ring-2 focus-within:ring-[#C4B5FD] transition-shadow">
                      <span className="block text-[10px] font-medium text-[#52525B]">
                        Name *
                      </span>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="mt-0.5 w-full bg-transparent text-[12px] text-[#111111] placeholder:text-neutral-400 focus:outline-none"
                      />
                    </label>

                    <label className="rounded-xl bg-[#F4F4F5] px-3 py-2 focus-within:ring-2 focus-within:ring-[#C4B5FD] transition-shadow">
                      <span className="block text-[10px] font-medium text-[#52525B]">
                        Email *
                      </span>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@brand.com"
                        className="mt-0.5 w-full bg-transparent text-[12px] text-[#111111] placeholder:text-neutral-400 focus:outline-none"
                      />
                    </label>

                    <label className="rounded-xl bg-[#F4F4F5] px-3 py-2 focus-within:ring-2 focus-within:ring-[#C4B5FD] transition-shadow">
                      <span className="block text-[10px] font-medium text-[#52525B]">
                        Brand
                      </span>
                      <input
                        type="text"
                        value={brand}
                        onChange={(e) => setBrand(e.target.value)}
                        placeholder="Company or brand"
                        className="mt-0.5 w-full bg-transparent text-[12px] text-[#111111] placeholder:text-neutral-400 focus:outline-none"
                      />
                    </label>
                  </div>

                  {/* What do you need? */}
                  <div className="mt-2 rounded-xl bg-[#F4F4F5] p-3">
                    <p className="text-[10px] font-medium text-[#52525B] mb-2">
                      What do you need?
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {needOptions.map((item) => {
                        const selected = needs.includes(item.label)
                        return (
                          <motion.button
                            key={item.id}
                            whileTap={{ scale: 0.94 }}
                            type="button"
                            onClick={() => toggleNeed(item.label)}
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                              selected
                                ? 'bg-[#0D0D0F] text-white shadow-xs'
                                : 'bg-white text-[#111111] hover:bg-neutral-100'
                            }`}
                          >
                            <span aria-hidden="true">{item.emoji}</span>
                            <span>{item.label}</span>
                          </motion.button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Budget & When? */}
                  <div className="mt-2 grid grid-cols-1 sm:grid-cols-12 gap-2">
                    <div className="sm:col-span-7 rounded-xl bg-[#F4F4F5] p-3">
                      <p className="text-[10px] font-medium text-[#52525B] mb-2">
                        Budget
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {budgetOptions.map((b) => {
                          const selected = budget === b
                          return (
                            <motion.button
                              key={b}
                              whileTap={{ scale: 0.94 }}
                              type="button"
                              onClick={() => setBudget(selected ? '' : b)}
                              className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                                selected
                                  ? 'bg-[#0D0D0F] text-white shadow-xs'
                                  : 'bg-white text-[#111111] hover:bg-neutral-100'
                              }`}
                            >
                              {b}
                            </motion.button>
                          )
                        })}
                      </div>
                    </div>

                    <div className="sm:col-span-5 rounded-xl bg-[#F4F4F5] p-3">
                      <p className="text-[10px] font-medium text-[#52525B] mb-2">
                        When?
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {monthOptions.map((m) => {
                          const selected = startMonth === m
                          return (
                            <motion.button
                              key={m}
                              whileTap={{ scale: 0.94 }}
                              type="button"
                              onClick={() => setStartMonth(m)}
                              className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                                selected
                                  ? 'bg-[#0D0D0F] text-white shadow-xs'
                                  : 'bg-white text-[#111111] hover:bg-neutral-100'
                              }`}
                            >
                              {m}
                            </motion.button>
                          )
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Message * */}
                  <label className="mt-2 block rounded-xl bg-[#F4F4F5] p-3 focus-within:ring-2 focus-within:ring-[#C4B5FD] transition-shadow">
                    <span className="block text-[10px] font-medium text-[#52525B]">
                      Message *
                    </span>
                    <textarea
                      rows={2}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="What should people remember about the brand?"
                      className="mt-0.5 w-full resize-none bg-transparent text-[12px] text-[#111111] placeholder:text-neutral-400 focus:outline-none"
                    />
                  </label>
                </div>

                {/* Smart Submit Button */}
                <motion.button
                  whileHover={isReady ? { scale: 1.01 } : undefined}
                  whileTap={isReady ? { scale: 0.99 } : undefined}
                  type="submit"
                  className={`w-full rounded-xl py-2.5 px-5 text-[12px] sm:text-[13px] font-medium transition-colors cursor-pointer ${
                    isReady
                      ? 'bg-[#0D0D0F] text-white hover:bg-neutral-800'
                      : 'bg-[#F4F4F5] text-[#52525B]'
                  }`}
                >
                  {getSubmitLabel()}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
