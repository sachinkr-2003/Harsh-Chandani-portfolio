import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function CustomCursor() {
  const [enabled] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: fine)').matches,
  )
  const [visible, setVisible] = useState(false)
  const [isHovering, setIsHovering] = useState(false)
  const [isPressed, setIsPressed] = useState(false)

  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)

  // Minimal smooth-trailing black dot like nicotm reference
  const dotX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.35 })
  const dotY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.35 })

  useEffect(() => {
    if (!enabled) return

    const handleMove = (e) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
      setVisible(true)

      const target = e.target instanceof Element ? e.target : null
      if (!target) return

      const interactiveEl = target.closest(
        'a, button, input, textarea, [role="button"], [data-cursor]',
      )
      setIsHovering(Boolean(interactiveEl))
    }

    const handleDown = () => setIsPressed(true)
    const handleUp = () => setIsPressed(false)
    const handleLeave = () => setVisible(false)

    window.addEventListener('mousemove', handleMove, { passive: true })
    window.addEventListener('mousedown', handleDown)
    window.addEventListener('mouseup', handleUp)
    document.addEventListener('mouseleave', handleLeave)

    return () => {
      window.removeEventListener('mousemove', handleMove)
      window.removeEventListener('mousedown', handleDown)
      window.removeEventListener('mouseup', handleUp)
      document.removeEventListener('mouseleave', handleLeave)
    }
  }, [enabled, mouseX, mouseY])

  if (!enabled || !visible) return null

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: dotX, y: dotY }}
      className="fixed top-0 left-0 z-[9999] pointer-events-none select-none"
    >
      <motion.span
        animate={{
          scale: isPressed ? 0.75 : isHovering ? 1.85 : 1,
          opacity: isHovering ? 0.25 : 0.9,
        }}
        transition={{ type: 'spring', stiffness: 360, damping: 26 }}
        className="block -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#111111]"
      />
    </motion.div>
  )
}
