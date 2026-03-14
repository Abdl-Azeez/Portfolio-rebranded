import { useState, useEffect } from 'react'
import { motion, useMotionValue, useSpring, type TargetAndTransition } from 'framer-motion'

type CursorVariant = 'default' | 'hover' | 'text'

// Ring appearance per variant
const ringAnimate: Record<CursorVariant, TargetAndTransition> = {
  default: { width: 32, height: 32, borderRadius: '50%',  backgroundColor: 'rgba(0,212,255,0)',    opacity: 1   },
  hover:   { width: 48, height: 48, borderRadius: '50%',  backgroundColor: 'rgba(0,212,255,0.15)', opacity: 1   },
  text:    { width: 52, height: 3,  borderRadius: 2,      backgroundColor: 'rgba(0,212,255,0.55)', opacity: 0.9 },
}

// Dot appearance per variant
const dotAnimate: Record<CursorVariant, TargetAndTransition> = {
  default: { scale: 1,   opacity: 1   },
  hover:   { scale: 1.5, opacity: 1   },
  text:    { scale: 0.5, opacity: 0.7 },
}

export default function CustomCursor() {
  // Detect touch devices on first render — hide on pointer: coarse
  const [isMobile] = useState<boolean>(
    () => globalThis.matchMedia('(pointer: coarse)').matches,
  )
  const [variant, setVariant] = useState<CursorVariant>('default')

  // Dot tracks mouse exactly via motion values
  const mx = useMotionValue(-200)
  const my = useMotionValue(-200)

  // Ring trails with spring lag
  const rx = useSpring(mx, { stiffness: 150, damping: 20 })
  const ry = useSpring(my, { stiffness: 150, damping: 20 })

  useEffect(() => {
    if (isMobile) return

    const handleMove = (e: MouseEvent) => {
      mx.set(e.clientX)
      my.set(e.clientY)
    }

    const handleOver = (e: MouseEvent) => {
      const el = e.target as HTMLElement
      if (el.closest('a, button, [role="button"], input, textarea, select, label, [data-cursor-hover]')) {
        setVariant('hover')
      } else if (el.closest('p, h1, h2, h3, h4, h5, h6, li, blockquote')) {
        setVariant('text')
      } else {
        setVariant('default')
      }
    }

    globalThis.addEventListener('mousemove', handleMove)
    globalThis.addEventListener('mouseover', handleOver)
    return () => {
      globalThis.removeEventListener('mousemove', handleMove)
      globalThis.removeEventListener('mouseover', handleOver)
    }
  }, [isMobile, mx, my])

  if (isMobile) return null

  return (
    <>
      {/* Outer ring — spring-lagged, morphs per variant */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9999] border-2 border-[#00d4ff]/50"
        style={{ x: rx, y: ry, translateX: '-50%', translateY: '-50%' }}
        animate={ringAnimate[variant]}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      />
      {/* Dot — exact mouse position, no lag */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9999] rounded-full bg-[#00d4ff]"
        style={{
          x: mx,
          y: my,
          translateX: '-50%',
          translateY: '-50%',
          width: 8,
          height: 8,
        }}
        animate={dotAnimate[variant]}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      />
    </>
  )
}
