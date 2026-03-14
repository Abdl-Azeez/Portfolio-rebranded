import { useScroll, useTransform, MotionValue } from 'framer-motion'
import { useRef } from 'react'

/**
 * Returns a motionValue representing scroll progress (0–1)
 * and a derived translateY value for parallax-style movement.
 */
export function useScrollProgress(speed: number = 0.2): {
  scrollYProgress: MotionValue<number>
  y: MotionValue<string>
  ref: React.RefObject<HTMLDivElement | null>
} {
  const ref = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [`${-speed * 100}px`, `${speed * 100}px`])

  return { scrollYProgress, y, ref }
}
