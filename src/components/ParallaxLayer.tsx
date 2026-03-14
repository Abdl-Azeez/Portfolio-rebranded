import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

interface ParallaxLayerProps {
  children: React.ReactNode
  /** Controls how fast the element moves relative to scroll. 0.2 = subtle, 0.5 = pronounced */
  speed?: number
  className?: string
}

/**
 * A reusable parallax wrapper that translates its children on the Y axis
 * based on scroll position × speed, giving layered depth to illustrations.
 */
export default function ParallaxLayer({
  children,
  speed = 0.2,
  className,
}: Readonly<ParallaxLayerProps>) {
  const ref = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [`${-speed * 100}px`, `${speed * 100}px`],
  )

  return (
    <motion.div ref={ref} style={{ y, willChange: 'transform' }} className={className}>
      {children}
    </motion.div>
  )
}
