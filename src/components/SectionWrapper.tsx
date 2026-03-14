import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'

interface SectionWrapperProps {
  children: React.ReactNode
  className?: string
  /** HTML id attribute forwarded to the underlying section element */
  id?: string
  /** Delay before animation starts (in seconds). Useful for staggering sibling sections. */
  delay?: number
}

/**
 * A reusable scroll-triggered fade-up wrapper.
 * Animates children from opacity 0 / y 40 → opacity 1 / y 0
 * when the section enters the viewport.
 */
export default function SectionWrapper({
  children,
  className,
  id,
  delay = 0,
}: Readonly<SectionWrapperProps>) {
  const { ref, inView } = useInView({
    threshold: 0.12,
    triggerOnce: true,
  })

  return (
    <motion.section
      ref={ref}
      id={id}
      className={className}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{
        type: 'spring',
        stiffness: 60,
        damping: 20,
        delay,
      }}
    >
      {children}
    </motion.section>
  )
}
