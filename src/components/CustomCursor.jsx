import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function CustomCursor() {
  const [enabled] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: fine)').matches,
  )
  const [visible, setVisible] = useState(false)
  const [isPressed, setIsPressed] = useState(false)
  const [hoverType, setHoverType] = useState('default')
  const [cursorLabel, setCursorLabel] = useState('')

  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)

  // Instant crisp pointer arrow
  const smoothX = useSpring(mouseX, { stiffness: 900, damping: 45, mass: 0.15 })
  const smoothY = useSpring(mouseY, { stiffness: 900, damping: 45, mass: 0.15 })

  // Trailing spring "bunda" (follower dot) that glides smoothly behind the arrow
  const trailX = useSpring(mouseX, { stiffness: 150, damping: 18, mass: 0.45 })
  const trailY = useSpring(mouseY, { stiffness: 150, damping: 18, mass: 0.45 })

  useEffect(() => {
    if (!enabled) return

    document.documentElement.classList.add('custom-cursor-active')

    const handleMove = (e) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
      setVisible(true)

      const target = e.target instanceof Element ? e.target : null
      if (!target) return

      const labeledEl = target.closest('[data-cursor]')
      if (labeledEl) {
        const label = labeledEl.getAttribute('data-cursor') || ''
        const color = labeledEl.getAttribute('data-cursor-color') || '#C4B5FD'
        setHoverType(color)
        setCursorLabel(label)
        return
      }

      const interactiveEl = target.closest('a, button, input, [role="button"]')
      if (interactiveEl) {
        setHoverType('interactive')
        setCursorLabel('')
        return
      }

      setHoverType('default')
      setCursorLabel('')
    }

    const handleDown = () => setIsPressed(true)
    const handleUp = () => setIsPressed(false)
    const handleLeave = () => setVisible(false)

    window.addEventListener('mousemove', handleMove, { passive: true })
    window.addEventListener('mousedown', handleDown)
    window.addEventListener('mouseup', handleUp)
    document.addEventListener('mouseleave', handleLeave)

    return () => {
      document.documentElement.classList.remove('custom-cursor-active')
      window.removeEventListener('mousemove', handleMove)
      window.removeEventListener('mousedown', handleDown)
      window.removeEventListener('mouseup', handleUp)
      document.removeEventListener('mouseleave', handleLeave)
    }
  }, [enabled, mouseX, mouseY])

  if (!enabled || !visible) return null

  const isInteractive = hoverType === 'interactive'
  const hasLabel = Boolean(cursorLabel)
  const accentColor = hasLabel
    ? hoverType
    : isInteractive
    ? '#8B5CF6'
    : '#EC4899'

  return (
    <>
      {/* Trailing Spring "Bunda" Orb + Orbiting Ring */}
      <motion.div
        aria-hidden="true"
        style={{ x: trailX, y: trailY }}
        className="fixed top-0 left-0 z-[9998] pointer-events-none select-none"
      >
        <motion.div
          animate={{
            scale: isPressed ? 0.75 : isInteractive || hasLabel ? 1.55 : 1,
          }}
          transition={{ type: 'spring', stiffness: 280, damping: 20 }}
          className="relative -translate-x-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center"
        >
          {/* Soft orbiting ring */}
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 rounded-full border border-dashed"
            style={{ borderColor: accentColor, opacity: 0.55 }}
          >
            {/* Orbiting mini dot on ring edge */}
            <span
              className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full shadow-xs"
              style={{ backgroundColor: '#FCE068' }}
            />
          </motion.span>

          {/* Center trailing bunda dot */}
          <motion.span
            animate={{
              scale: isPressed ? 1.4 : isInteractive ? 0.7 : 1,
            }}
            className="w-2.5 h-2.5 rounded-full shadow-sm border border-white/80"
            style={{ backgroundColor: accentColor }}
          />
        </motion.div>
      </motion.div>

      {/* Main Crisp Designer Vector Arrow */}
      <motion.div
        aria-hidden="true"
        style={{ x: smoothX, y: smoothY }}
        className="fixed top-0 left-0 z-[9999] pointer-events-none select-none"
      >
        <motion.svg
          width="26"
          height="26"
          viewBox="0 0 28 28"
          fill="none"
          animate={{
            scale: isPressed ? 0.84 : isInteractive ? 1.12 : 1,
            rotate: isPressed ? -8 : isInteractive ? -4 : 0,
          }}
          transition={{ type: 'spring', stiffness: 450, damping: 26 }}
          className="drop-shadow-[0_4px_10px_rgba(0,0,0,0.28)]"
        >
          <path
            d="M4.2 3.2L22.8 10.6C24.2 11.1 24.1 13.1 22.6 13.5L14.5 15.8L11.2 23.4C10.6 24.8 8.6 24.6 8.3 23.1L3.2 4.8C2.9 3.6 3.1 2.8 4.2 3.2Z"
            fill={isInteractive ? '#8B5CF6' : '#111111'}
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </motion.svg>

        {/* Dynamic Context Pill attached to Cursor Arrow */}
        <AnimatePresence>
          {hasLabel && (
            <motion.div
              initial={{ opacity: 0, scale: 0.75, x: 10, y: 12 }}
              animate={{ opacity: 1, scale: 1, x: 16, y: 16 }}
              exit={{ opacity: 0, scale: 0.75, x: 8, y: 10 }}
              transition={{ type: 'spring', stiffness: 400, damping: 26 }}
              className="absolute top-0 left-0 rounded-full px-3 py-1 text-[11px] font-semibold text-[#111111] whitespace-nowrap shadow-[0_6px_20px_rgba(0,0,0,0.18)] border border-white/60"
              style={{ backgroundColor: hoverType }}
            >
              {cursorLabel}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  )
}
