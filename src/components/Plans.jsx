import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { plansData } from '../data/portfolioData'
import Reveal from './Reveal'

export function PixelTree({ variant = 'sakura' }) {
  const isGolden = variant === 'golden'
  const c1 = isGolden ? '#FEF08A' : '#FBCFE8'
  const c2 = isGolden ? '#EAB308' : '#F472B6'
  const c3 = isGolden ? '#CA8A04' : '#EC4899'
  const c4 = isGolden ? '#A16207' : '#DB2777'
  const trunk = '#4A2C22'
  const trunkDark = '#361E16'

  return (
    <motion.svg
      viewBox="0 0 36 38"
      animate={{ rotate: [-1.2, 1.4, -1.2] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      style={{ transformOrigin: 'bottom center' }}
      className="w-40 sm:w-52 lg:w-56 h-auto pointer-events-none select-none"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Trunk & branches */}
      <rect x="19" y="13" width="3" height="23" fill={trunk} />
      <rect x="20" y="15" width="1" height="21" fill={trunkDark} />
      <rect x="18" y="34" width="5" height="2" fill={trunk} />
      <rect x="16" y="35" width="9" height="1" fill={trunkDark} />
      <rect x="13" y="21" width="6" height="2" fill={trunk} />
      <rect x="22" y="18" width="6" height="2" fill={trunk} />
      <rect x="15" y="15" width="4" height="2" fill={trunk} />

      {/* Top canopy cluster */}
      <rect x="13" y="3" width="13" height="2" fill={c2} />
      <rect x="11" y="5" width="17" height="3" fill={c2} />
      <rect x="14" y="4" width="7" height="2" fill={c1} />
      <rect x="10" y="8" width="19" height="4" fill={c3} />
      <rect x="12" y="7" width="8" height="3" fill={c1} />
      <rect x="13" y="12" width="14" height="2" fill={c4} />

      {/* Left canopy cluster */}
      <rect x="4" y="16" width="12" height="2" fill={c2} />
      <rect x="2" y="18" width="16" height="3" fill={c2} />
      <rect x="5" y="17" width="6" height="2" fill={c1} />
      <rect x="3" y="21" width="14" height="3" fill={c3} />
      <rect x="6" y="24" width="9" height="2" fill={c4} />

      {/* Right canopy cluster */}
      <rect x="23" y="13" width="10" height="2" fill={c2} />
      <rect x="22" y="15" width="12" height="3" fill={c1} />
      <rect x="24" y="18" width="10" height="3" fill={c3} />
      <rect x="25" y="21" width="7" height="2" fill={c4} />

      {/* Lower right cluster */}
      <rect x="22" y="24" width="9" height="2" fill={c2} />
      <rect x="20" y="26" width="11" height="2" fill={c1} />
      <rect x="22" y="28" width="8" height="2" fill={c3} />

      {/* Drifting pixel petals */}
      <motion.rect
        x="3"
        y="31"
        width="1"
        height="1"
        fill={c2}
        animate={{ y: [0, 3, 0], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 3.5, repeat: Infinity }}
      />
      <rect x="7" y="35" width="2" height="1" fill={c2} />
      <rect x="11" y="35" width="1" height="1" fill={c3} />
      <rect x="26" y="35" width="2" height="1" fill={c2} />
      <rect x="30" y="35" width="1" height="1" fill={c3} />
    </motion.svg>
  )
}

export default function Plans({ onOpenProject }) {
  const [billing, setBilling] = useState('upfront')
  const isUpfront = billing === 'upfront'

  return (
    <section
      id="plans"
      className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-24"
    >
      <Reveal>
        {/* Header Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-start gap-1.5">
            <h2 className="text-[clamp(2rem,3.6vw,3.15rem)] font-semibold tracking-[-0.03em] leading-none text-[#111111]">
              {plansData.heading}
            </h2>
            <span className="text-[12px] font-medium text-[#71717A] mt-1 tabular-nums">
              {plansData.count}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4 ml-auto">
            <p className="text-[12px] sm:text-[13px] text-[#71717A]">
              {plansData.subtitle}
            </p>

            {/* Sliding Toggle Pill */}
            <div className="inline-flex items-center rounded-xl bg-[#F4F4F5] p-1">
              <button
                type="button"
                onClick={() => setBilling('upfront')}
                className={`relative inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-[12px] font-medium transition-colors cursor-pointer ${
                  isUpfront ? 'text-[#111111]' : 'text-[#71717A] hover:text-[#111111]'
                }`}
              >
                {isUpfront && (
                  <motion.span
                    layoutId="plans-billing-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-lg bg-white shadow-xs"
                  />
                )}
                <span className="relative z-10">Project / Role</span>
                <span className="relative z-10 rounded-md bg-[#E9D5FF] text-[#6B21A8] px-1.5 py-0.5 text-[10px] font-semibold">
                  Active
                </span>
              </button>
              <button
                type="button"
                onClick={() => setBilling('monthly')}
                className={`relative rounded-lg px-4 py-2 text-[12px] font-medium transition-colors cursor-pointer ${
                  !isUpfront ? 'text-[#111111]' : 'text-[#71717A] hover:text-[#111111]'
                }`}
              >
                {!isUpfront && (
                  <motion.span
                    layoutId="plans-billing-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-lg bg-white shadow-xs"
                  />
                )}
                <span className="relative z-10">Retainer / Advisory</span>
              </button>
            </div>
          </div>
        </div>

        {/* Two Plan Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          {plansData.plans.map((plan) => {
            const price = isUpfront ? plan.upfrontPrice : plan.monthlyPrice
            const strike = isUpfront ? plan.upfrontStrike : plan.monthlyStrike
            const save = isUpfront ? plan.upfrontSave : plan.monthlySave
            const note = isUpfront ? plan.upfrontNote : plan.monthlyNote

            return (
              <motion.div
                key={plan.id}
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                className="rounded-2xl p-6 sm:p-7 relative overflow-hidden flex flex-col justify-between min-h-[420px] sm:min-h-[470px] hover:shadow-[0_16px_38px_rgba(0,0,0,0.08)] transition-shadow"
                style={{ backgroundColor: plan.bg, color: plan.textColor }}
              >
                <div className="relative z-10 max-w-[360px]">
                  <h3 className="text-[26px] sm:text-[28px] font-semibold tracking-tight leading-none">
                    {plan.name}
                  </h3>
                  <p
                    className="mt-2.5 text-[12px] sm:text-[13px] leading-snug whitespace-pre-line"
                    style={{ color: plan.subColor }}
                  >
                    {plan.description}
                  </p>

                  {/* Animated Price/Mode Crossfade */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${plan.id}-${billing}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="mt-6 flex items-center gap-3">
                        <span className="text-[38px] sm:text-[44px] font-semibold tracking-tight leading-none tabular-nums">
                          {price}
                        </span>

                        {isUpfront ? (
                          <div className="flex flex-col items-start gap-0.5">
                            <span
                              className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                              style={{
                                backgroundColor: plan.saveBg,
                                color: plan.saveText,
                              }}
                            >
                              {save}
                            </span>
                            {strike && (
                              <span
                                className="text-[12px] line-through opacity-75 tabular-nums"
                                style={{ color: plan.subColor }}
                              >
                                {strike}
                              </span>
                            )}
                          </div>
                        ) : (
                          <span
                            className="text-[13px] font-medium"
                            style={{ color: plan.subColor }}
                          >
                            / flexible
                          </span>
                        )}
                      </div>

                      <p
                        className="mt-2.5 text-[12px] leading-snug whitespace-pre-line"
                        style={{ color: plan.subColor }}
                      >
                        {note}
                      </p>
                    </motion.div>
                  </AnimatePresence>

                  {/* Feature Checklist */}
                  <ul className="mt-6 flex flex-col gap-2.5 text-[13px] font-medium">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2.5">
                        <span
                          className="w-4.5 h-4.5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0"
                          style={{
                            backgroundColor: plan.checkBg,
                            color: plan.checkColor,
                          }}
                          aria-hidden="true"
                        >
                          ✓
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Specs Table */}
                  <div className="mt-6 flex flex-col gap-2 text-[12px]">
                    {plan.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="flex items-center justify-between gap-4 max-w-[290px]"
                      >
                        <span
                          className="flex items-center gap-2"
                          style={{ color: plan.subColor }}
                        >
                          <span aria-hidden="true">{spec.icon}</span>
                          <span>{spec.label}</span>
                        </span>
                        <span className="font-medium">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom CTA Button */}
                <div className="relative z-10 mt-7 max-w-[280px]">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={onOpenProject}
                    className="w-full inline-flex items-center justify-center rounded-xl py-3 px-6 text-[13px] font-medium transition-opacity hover:opacity-90 cursor-pointer"
                    style={{
                      backgroundColor: plan.buttonBg,
                      color: plan.buttonText,
                    }}
                  >
                    {plan.buttonLabel}
                  </motion.button>
                </div>

                {/* Pixel Tree Illustration */}
                <div className="absolute bottom-0 right-1 sm:right-5 pointer-events-none opacity-25 sm:opacity-100">
                  <PixelTree variant={plan.treeVariant} />
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom Disclaimer Bar */}
        <div className="mt-3 rounded-2xl bg-[#F4F4F5] px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-[12px] text-[#71717A]">{plansData.footerNote}</p>

          <div className="flex items-center gap-3 ml-auto">
            <span className="text-[12px] text-[#71717A]">
              {plansData.footerPrompt}
            </span>
            <motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={onOpenProject}
              className="rounded-xl bg-white text-[#111111] px-4 py-2 text-[12px] font-medium shadow-xs hover:bg-neutral-50 transition-colors cursor-pointer"
            >
              {plansData.footerCta}
            </motion.button>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
