import { useEffect } from 'react'
import { motion, useAnimate } from 'framer-motion'

interface PreloaderProps {
  onComplete: () => void
}

/**
 * Cinematic "AA" initials preloader.
 *
 * Sequence:
 *  1) Left "A" slides in from left, right "A" from right → meet center (0.6s)
 *  2) Both letters scale up; cyan underline draws left→right (0.3s)
 *  3) Entire overlay scales up + fades out (0.4s)
 *  4) onComplete() called → parent unmounts this component
 */
export default function Preloader({ onComplete }: Readonly<PreloaderProps>) {
  const [scope, animate] = useAnimate()

  useEffect(() => {
    const runSequence = async () => {
      // ── Step 1: letters fly in from opposite sides ────────────────
      await animate([
        ['#aa-left',  { x: 0, opacity: 1 }, { duration: 0.6, ease: [0.16, 1, 0.3, 1] }],
        ['#aa-right', { x: 0, opacity: 1 }, { duration: 0.6, ease: [0.16, 1, 0.3, 1], at: '<' }],
      ])

      // ── Step 2: scale up + underline draws ───────────────────────
      await animate([
        ['#aa-left',        { scale: 1.12 }, { duration: 0.3, ease: 'easeOut' }],
        ['#aa-right',       { scale: 1.12 }, { duration: 0.3, ease: 'easeOut', at: '<' }],
        ['#underline-path', { pathLength: 1 }, { duration: 0.35, ease: 'easeInOut', at: '<' }],
      ])

      // ── Step 3: overlay fades out ─────────────────────────────────
      await animate(scope.current, { opacity: 0, scale: 1.08 }, { duration: 0.4, ease: 'easeIn' })

      onComplete()
    }

    runSequence()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <motion.div
      ref={scope}
      className="fixed inset-0 z-[99998] flex flex-col items-center justify-center bg-[var(--background)] select-none overflow-hidden"
    >
      {/* ── "AA" initials ─────────────────────────────────────────── */}
      <div className="flex items-end leading-none">
        <motion.span
          id="aa-left"
          className="inline-block font-display text-[120px] font-black text-[#00d4ff] leading-none tracking-tight"
          initial={{ x: -80, opacity: 0 }}
        >
          A
        </motion.span>
        <motion.span
          id="aa-right"
          className="inline-block font-display text-[120px] font-black text-[#00d4ff] leading-none tracking-tight"
          initial={{ x: 80, opacity: 0 }}
        >
          A
        </motion.span>
      </div>

      {/* ── Cyan underline that draws left → right ────────────────── */}
      <svg
        width="160"
        height="4"
        viewBox="0 0 160 4"
        fill="none"
        className="mt-3"
        aria-hidden="true"
      >
        <motion.path
          id="underline-path"
          d="M 0 2 L 160 2"
          stroke="#00d4ff"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
        />
      </svg>
    </motion.div>
  )
}
