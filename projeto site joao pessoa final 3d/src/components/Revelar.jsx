import { motion, useReducedMotion } from 'framer-motion'

// EFEITO 1: animação ao scrollar. O conteúdo entra com fade e subida (uma vez só).
// PROPS: children, atraso (segundos) e className.
export default function Revelar({ children, atraso = 0, className }) {
  const reduzir = useReducedMotion()

  if (reduzir) return <div className={className}>{children}</div>

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay: atraso, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}
