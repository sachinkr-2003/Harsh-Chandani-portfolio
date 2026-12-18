import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { servicesData } from '../data/portfolioData'
import { NicoAvatar } from './Avatars'
import Reveal from './Reveal'

function ServicePreviewModal({ service, onClose, onRequestService }) {
  useEffect(() => {
    if (!service) return
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [service, onClose])

  return (
    <AnimatePresence>
      {service && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[115] bg-black/55 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={service.title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ type: 'spring', stiffness: 300, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[780px] rounded-3xl overflow-hidden bg-white shadow-[0_28px_80px_rgba(0,0,0,0.38)] my-auto"
          >
            {/* Top Banner with Service Color & Preview Image */}
            <div className="relative h-52 sm:h-64 overflow-hidden bg-[#0D0D0F]">
              <img
                src={service.previewImage}
                alt={service.title}
                className="w-full h-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-black/25" />

              <div className="absolute top-4 inset-x-4 flex items-center justify-between gap-2">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-semibold shadow-xs"
                  style={{ backgroundColor: service.bg, color: service.textColor }}
                >
                  <span>{service.emoji}</span>
                  <span>{service.title}</span>
                </span>

                <motion.button
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  type="button"
                  onClick={onClose}
                  className="rounded-full bg-white text-[#111111] px-4 py-1.5 text-[12px] font-medium shadow-sm cursor-pointer"
                >
                  Close
                </motion.button>
              </div>

              <div className="absolute bottom-4 left-5 right-5 text-white">
                <p className="text-[11px] uppercase tracking-wider text-white/75 font-medium">
                  Delivered for
                </p>
                <p className="text-lg sm:text-xl font-semibold tracking-tight">
                  {service.sampleBrands.join('  •  ')}
                </p>
              </div>
            </div>

            {/* Body */}
            <div className="p-5 sm:p-6">
              <p className="text-[14px] text-[#3F3F46] leading-relaxed">
                {service.highlight}
              </p>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-2xl bg-[#F4F4F5] p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#71717A] mb-2.5">
                    Included Deliverables
                  </p>
                  <div className="flex flex-col gap-2">
                    {service.deliverables.map((d) => (
                      <div key={d.label} className="text-[12px]">
                        <p className="font-semibold text-[#111111]">
                          {d.emoji} {d.label}
                        </p>
                        <p className="text-[#52525B]">{d.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl bg-[#F4F4F5] p-4 flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#71717A] mb-2.5">
                      Software &amp; AI Stack
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {service.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-full bg-white px-3 py-1 text-[11px] font-medium text-[#111111] shadow-2xs"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={() => {
                      onClose()
                      onRequestService?.()
                    }}
                    className="mt-4 w-full rounded-xl bg-[#0D0D0F] text-white py-2.5 px-4 text-[13px] font-medium hover:bg-neutral-800 transition-colors cursor-pointer"
                  >
                    Start a {service.title.toLowerCase()} project ↗
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default function Services({ onOpenProject }) {
  const [openKey, setOpenKey] = useState(null)
  const [activeService, setActiveService] = useState(null)

  const toggleItem = (serviceId, label) => {
    const key = `${serviceId}-${label}`
    setOpenKey((prev) => (prev === key ? null : key))
  }

  return (
    <section
      id="services"
      className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-20"
    >
      <Reveal>
        {/* Header Row */}
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div className="flex items-start gap-1.5">
            <h2 className="text-[clamp(2rem,3.6vw,3.15rem)] font-semibold tracking-[-0.03em] leading-none text-[#111111]">
              {servicesData.heading}
            </h2>
            <span className="text-[12px] font-medium text-[#71717A] mt-1 tabular-nums">
              {servicesData.count}
            </span>
          </div>

          <p className="text-[12px] sm:text-[13px] text-[#71717A] leading-snug whitespace-pre-line sm:text-right">
            {servicesData.subtitle}
          </p>
        </div>

        {/* 4 Service Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
          {servicesData.items.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                type: 'spring',
                stiffness: 220,
                damping: 24,
                delay: idx * 0.08,
              }}
              whileHover={{ y: -4 }}
              className="rounded-2xl p-4 sm:p-5 flex flex-col justify-between min-h-[370px] transition-shadow hover:shadow-md"
              style={{ backgroundColor: service.bg }}
            >
              <div>
                {/* Top Emoji + Self-Contained Preview Pill */}
                <div className="flex items-center justify-between gap-2">
                  <motion.span
                    whileHover={{ scale: 1.2, rotate: 8 }}
                    className="text-2xl leading-none inline-block cursor-default"
                    aria-hidden="true"
                  >
                    {service.emoji}
                  </motion.span>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    data-cursor="Preview ✦"
                    data-cursor-color={service.bg}
                    onClick={() => setActiveService(service)}
                    className="rounded-full bg-white px-3 py-1.5 text-[11px] sm:text-[12px] font-medium text-[#111111] shadow-xs hover:bg-neutral-100 transition-colors cursor-pointer"
                  >
                    {service.cta}
                  </motion.button>
                </div>

                {/* Title & Description */}
                <h3
                  className="mt-7 text-[24px] sm:text-[26px] font-semibold tracking-tight leading-tight"
                  style={{ color: service.textColor }}
                >
                  {service.title}
                </h3>
                <p
                  className="mt-2 text-[12px] sm:text-[13px] leading-relaxed opacity-85"
                  style={{ color: service.textColor }}
                >
                  {service.description}
                </p>
              </div>

              {/* White Inner Deliverables Card */}
              <div className="mt-6 rounded-xl bg-white p-1.5 shadow-xs divide-y divide-neutral-100">
                {service.deliverables.map((item) => {
                  const key = `${service.id}-${item.label}`
                  const isOpen = openKey === key

                  return (
                    <div key={item.label} className="px-2.5 py-2.5">
                      <button
                        type="button"
                        onClick={() => toggleItem(service.id, item.label)}
                        className="w-full flex items-center justify-between gap-2 text-left cursor-pointer group"
                      >
                        <span className="flex items-center gap-2.5 text-[13px] font-medium text-[#111111]">
                          <span className="text-sm" aria-hidden="true">
                            {item.emoji}
                          </span>
                          <span>{item.label}</span>
                        </span>

                        <motion.span
                          animate={{ rotate: isOpen ? 45 : 0 }}
                          transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                          className="w-6 h-6 rounded-full flex items-center justify-center text-sm font-semibold"
                          style={{
                            backgroundColor: service.plusBg,
                            color: service.plusText,
                          }}
                          aria-hidden="true"
                        >
                          +
                        </motion.span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.p
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.22, ease: 'easeOut' }}
                            className="overflow-hidden pt-2 pl-6 pr-2 text-[11px] sm:text-[12px] text-neutral-500 leading-relaxed"
                          >
                            {item.detail}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  )
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Dark Banner */}
        <div className="mt-3 rounded-2xl bg-[#0D0D0F] text-white p-2.5 pl-3 sm:pl-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <span className="w-10 h-10 rounded-full bg-[#FCE068] overflow-hidden shrink-0 flex items-center justify-center">
              <NicoAvatar className="w-10 h-10" />
            </span>
            <div>
              <p className="text-[13px] sm:text-[14px] font-semibold text-white">
                {servicesData.footerBanner.heading}
              </p>
              <p className="text-[12px] text-neutral-400">
                {servicesData.footerBanner.subtext}
              </p>
            </div>
          </div>

          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={onOpenProject}
            className="rounded-xl sm:rounded-full bg-white text-[#111111] px-6 py-3 text-[13px] font-medium hover:bg-neutral-200 transition-colors ml-auto sm:ml-0 cursor-pointer"
          >
            {servicesData.footerBanner.cta}
          </motion.button>
        </div>
      </Reveal>

      {/* In-Page Service Craft Preview Modal */}
      <ServicePreviewModal
        service={activeService}
        onClose={() => setActiveService(null)}
        onRequestService={onOpenProject}
      />
    </section>
  )
}
