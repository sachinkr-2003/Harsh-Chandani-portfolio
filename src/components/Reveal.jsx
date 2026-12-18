import { motion } from 'framer-motion'

export default function Reveal({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        type: 'spring',
        stiffness: 220,
        damping: 26,
        delay: delay / 1000,
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
