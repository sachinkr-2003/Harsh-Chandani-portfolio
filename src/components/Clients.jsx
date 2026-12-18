import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { clientsData } from '../data/portfolioData'
import Reveal from './Reveal'

function ClientLogoMark({ id, large = false }) {
  const sizeClass = large ? 'scale-[1.4]' : ''

  switch (id) {
    case 'fresh-bus':
      return (
        <div className={`inline-flex flex-col items-center ${sizeClass}`}>
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#111111] text-[#FCE068] px-3 py-1.5 text-[12px] font-black tracking-tight leading-none shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#22C55E]" />
            FRESH BUS
          </span>
          <span className="mt-1.5 text-[10px] font-medium text-neutral-600">
            Electric Mobility
          </span>
        </div>
      )
    case 'sanaphomz':
      return (
        <div className={`inline-flex flex-col items-center ${sizeClass}`}>
          <span className="inline-flex items-center gap-1 border-2 border-[#111111] rounded-md px-2.5 py-1 text-[11px] font-black tracking-wider text-[#111111] leading-none">
            <span>⌂</span>
            <span>SANAPHOMZ</span>
          </span>
          <span className="mt-1.5 text-[10px] font-medium text-neutral-600">
            Real Estate AI
          </span>
        </div>
      )
    case 'rediff':
      return (
        <div className={`inline-flex flex-col items-center ${sizeClass}`}>
          <span className="rounded-lg bg-[#DC2626] text-white px-3 py-1.5 text-[13px] font-black tracking-tight leading-none">
            rediff<span className="font-normal opacity-90">.com</span>
          </span>
          <span className="mt-1.5 text-[10px] font-medium text-neutral-600">
            Media Flagship
          </span>
        </div>
      )
    case 'myglamm':
      return (
        <div className={`inline-flex flex-col items-center ${sizeClass}`}>
          <span className="rounded-full bg-[#831843] text-white px-3.5 py-1.5 text-[12px] font-bold tracking-tight leading-none">
            MyGlamm
          </span>
          <span className="mt-1.5 text-[10px] font-medium text-neutral-600">
            Beauty D2C
          </span>
        </div>
      )
    case 'plum':
      return (
        <div className={`inline-flex flex-col items-center ${sizeClass}`}>
          <span className="rounded-full bg-[#4C1D95] text-white px-4 py-1.5 text-[13px] font-extrabold lowercase tracking-tight leading-none">
            plum
          </span>
          <span className="mt-1.5 text-[10px] font-medium text-neutral-600">
            Skincare Brand
          </span>
        </div>
      )
    case 'nasher':
      return (
        <div className={`inline-flex flex-col items-center ${sizeClass}`}>
          <span className="border-2 border-[#18181B] rounded-sm px-2.5 py-1 text-[11px] font-black tracking-wider text-[#18181B] leading-none">
            NASHER MILES
          </span>
          <span className="mt-1.5 text-[10px] font-medium text-neutral-600">
            Travel D2C
          </span>
        </div>
      )
    case 'odigma':
      return (
        <div className={`inline-flex flex-col items-center ${sizeClass}`}>
          <span className="rounded-lg bg-[#0369A1] text-white px-3 py-1.5 text-[12px] font-black tracking-wide leading-none">
            ODIGMA
          </span>
          <span className="mt-1.5 text-[10px] font-medium text-neutral-600">
            30+ Clients
          </span>
        </div>
      )
    case 'midjourney':
      return (
        <div className={`inline-flex flex-col items-center ${sizeClass}`}>
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-white border border-neutral-300 px-2.5 py-1.5 text-[11px] font-bold text-[#111111] leading-none shadow-2xs">
            <span className="text-[#8B5CF6]">✦</span>
            <span>Midjourney</span>
          </span>
          <span className="mt-1.5 text-[10px] font-medium text-neutral-600">
            + Adobe Firefly
          </span>
        </div>
      )
    case 'higgsfield':
      return (
        <div className={`inline-flex flex-col items-center ${sizeClass}`}>
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-white border border-neutral-300 px-2.5 py-1.5 text-[11px] font-bold text-[#111111] leading-none shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-amber-500" />
            <span>Higgsfield</span>
          </span>
          <span className="mt-1.5 text-[10px] font-medium text-neutral-600">
            + OpenArt
          </span>
        </div>
      )
    case 'sora':
      return (
        <div className={`inline-flex flex-col items-center ${sizeClass}`}>
          <span className="rounded-lg bg-[#18181B] text-white px-3 py-1.5 text-[12px] font-bold tracking-tight leading-none">
            Sora AI
          </span>
          <span className="mt-1.5 text-[10px] font-medium text-neutral-600">
            + HeyGen &amp; VEED
          </span>
        </div>
      )
    case 'adobe':
      return (
        <div className={`inline-flex flex-col items-center ${sizeClass}`}>
          <div className="inline-flex items-center gap-1">
            <span className="rounded-md bg-[#001E36] text-[#31A8FF] px-2 py-1 text-[11px] font-black leading-none">
              Ps
            </span>
            <span className="rounded-md bg-[#330000] text-[#FF9A00] px-2 py-1 text-[11px] font-black leading-none">
              Ai
            </span>
          </div>
          <span className="mt-1.5 text-[10px] font-medium text-neutral-600">
            Adobe Creative
          </span>
        </div>
      )
    case 'figma':
    default:
      return (
        <div className={`inline-flex flex-col items-center ${sizeClass}`}>
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-white border border-neutral-300 px-3 py-1.5 text-[12px] font-bold text-[#111111] leading-none shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-gradient-to-tr from-[#F24E1E] via-[#A259FF] to-[#0ACF83]" />
            <span>Figma</span>
          </span>
          <span className="mt-1.5 text-[10px] font-medium text-neutral-600">
            + Affinity
          </span>
        </div>
      )
  }
}

export default function Clients({ onOpenProject }) {
  const [selectedId, setSelectedId] = useState(clientsData.defaultClientId)
  const activeClient =
    clientsData.clients.find((c) => c.id === selectedId) ?? clientsData.clients[0]

  return (
    <section
      id="clients"
      className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-20"
    >
      <Reveal>
        {/* Header Row */}
        <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
          <div className="flex items-start gap-1.5">
            <h2 className="text-[clamp(2rem,3.6vw,3.15rem)] font-semibold tracking-[-0.03em] leading-none text-[#111111]">
              {clientsData.heading}
            </h2>
            <span className="text-[12px] font-medium text-[#71717A] mt-1 tabular-nums">
              {clientsData.count}
            </span>
          </div>

          <p className="text-[12px] sm:text-[13px] text-[#71717A]">
            {clientsData.subtitle}
          </p>
        </div>

        {/* Bento Grid: Spotlight + 12 Tiles */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5">
          {/* Left Spotlight Card */}
          <div
            className="lg:col-span-4 rounded-2xl p-4 sm:p-5 flex flex-col justify-between min-h-[348px] transition-colors duration-300"
            style={{ backgroundColor: activeClient.accentBg }}
          >
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-[20px] sm:text-[24px] font-medium tracking-tight text-[#111111]">
                {clientsData.spotlightHeading}
              </h3>
              <button
                type="button"
                onClick={onOpenProject}
                className="rounded-full bg-white/90 hover:bg-white px-3 py-1 text-[11px] font-medium text-[#111111] shadow-2xs transition-colors cursor-pointer shrink-0"
              >
                Hire ↗
              </button>
            </div>

            <div className="my-6 flex flex-col items-center justify-center min-h-[96px] gap-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeClient.id}
                  initial={{ opacity: 0, scale: 0.86, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -8 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                >
                  <ClientLogoMark id={activeClient.id} large />
                </motion.div>
              </AnimatePresence>

              {/* Tag Pills */}
              <div className="flex flex-wrap justify-center gap-1.5 mt-2">
                {activeClient.tags?.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-white/75 px-2.5 py-0.5 text-[10px] font-semibold text-[#111111]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeClient.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="rounded-xl bg-white px-4 py-3 flex items-center justify-between shadow-xs"
              >
                <div>
                  <p className="text-[14px] font-semibold text-[#111111]">
                    {activeClient.name}
                  </p>
                  <p className="text-[12px] text-neutral-500">{activeClient.job}</p>
                </div>
                <span className="text-base" aria-hidden="true">
                  {activeClient.emoji}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right 12 Logo Tiles */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {clientsData.clients.map((client) => {
              const isSelected = client.id === activeClient.id
              return (
                <motion.button
                  key={client.id}
                  type="button"
                  data-cursor="Inspect ↗"
                  data-cursor-color={client.accentBg}
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setSelectedId(client.id)}
                  aria-label={`Select ${client.name}`}
                  className="relative rounded-xl min-h-[108px] p-4 flex items-center justify-center cursor-pointer bg-[#F4F4F5] overflow-hidden"
                >
                  {isSelected && (
                    <motion.span
                      layoutId="active-client-tile"
                      transition={{ type: 'spring', stiffness: 340, damping: 28 }}
                      className="absolute inset-0 rounded-xl"
                      style={{ backgroundColor: client.accentBg }}
                    />
                  )}
                  <div className="relative z-10">
                    <ClientLogoMark id={client.id} />
                  </div>
                </motion.button>
              )
            })}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
