import { useState, memo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import SectionWrapper from './SectionWrapper'
import ParallaxLayer from './ParallaxLayer'
import { experience } from '@/data/experience'
import type { Experience as ExperienceType } from '@/types'

// ─── Laptop illustration — screen showing rich code + keyboard detail ────────
const LaptopIllustration = memo(function LaptopIllustration() {
  // Code token rows: [x, y, width, color, opacity]
  const tokens: [number, number, number, string, number][] = [
    // line 1 — import keyword + module
    [96, 62,  44, '#4da6ff', 0.35], [144, 62, 10, '#00d4ff', 0.2], [158, 62, 80, '#00d4ff', 0.22], [242, 62, 10, '#4da6ff', 0.2], [256, 62, 60, '#00d4ff', 0.18],
    // line 2 — blank indent
    [96, 78,  22, '#4da6ff', 0.2], [122, 78, 50, '#00d4ff', 0.16], [176, 78, 10, '#00d4ff', 0.2], [190, 78, 70, '#4da6ff', 0.14],
    // line 3 — highlighted active
    [96, 94,  50, '#00d4ff', 0.3], [150, 94, 12, '#4da6ff', 0.25], [166, 94, 90, '#00d4ff', 0.22], [260, 94, 30, '#4da6ff', 0.18],
    // line 4
    [106,110, 30, '#4da6ff', 0.18], [140,110, 80, '#00d4ff', 0.14], [224,110, 12, '#4da6ff', 0.2],
    // line 5
    [106,126, 55, '#00d4ff', 0.18], [165,126, 10, '#4da6ff', 0.2], [179,126, 60, '#00d4ff', 0.14],
    // line 6 — highlighted
    [96, 142, 44, '#00d4ff', 0.28], [144,142, 10, '#4da6ff', 0.22], [158,142,100, '#00d4ff', 0.18],
    // line 7
    [106,158, 25, '#4da6ff', 0.16], [135,158, 70, '#00d4ff', 0.13], [209,158, 40, '#4da6ff', 0.14],
    // line 8
    [106,174, 60, '#00d4ff', 0.14], [170,174, 10, '#4da6ff', 0.18], [184,174, 55, '#00d4ff', 0.12],
    // line 9
    [96, 190, 38, '#4da6ff', 0.2], [138,190, 12, '#00d4ff', 0.2], [154,190, 75, '#00d4ff', 0.14],
    // line 10
    [96, 206, 28, '#00d4ff', 0.22], [128,206, 10, '#4da6ff', 0.18],
  ]

  return (
    <svg width="480" height="340" viewBox="0 0 480 340" fill="none" aria-hidden="true" className="select-none">
      <defs>
        <radialGradient id="lp-glow" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#00d4ff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="0" y="0" width="480" height="340" fill="url(#lp-glow)" />

      {/* ── Screen body ── */}
      <rect x="56"  y="16"  width="368" height="236" rx="14" stroke="#00d4ff" strokeWidth="1.5" opacity="0.12" fill="rgba(0,212,255,0.015)" />
      {/* Screen bezel */}
      <rect x="72"  y="30"  width="336" height="208" rx="6"  stroke="#00d4ff" strokeWidth="0.8" opacity="0.06" fill="rgba(0,212,255,0.01)" />
      {/* Top notch */}
      <rect x="218" y="16" width="44" height="5" rx="2.5" fill="#00d4ff" opacity="0.07" />
      {/* Corner dots */}
      <circle cx="56"  cy="16"  r="3" fill="#00d4ff" opacity="0.12" />
      <circle cx="424" cy="16"  r="3" fill="#00d4ff" opacity="0.12" />
      <circle cx="56"  cy="252" r="3" fill="#00d4ff" opacity="0.12" />
      <circle cx="424" cy="252" r="3" fill="#00d4ff" opacity="0.12" />

      {/* ── Title bar ── */}
      <rect x="72" y="30" width="336" height="22" rx="4" fill="rgba(0,212,255,0.03)" />
      <line x1="72" y1="52" x2="408" y2="52" stroke="#00d4ff" strokeWidth="0.7" opacity="0.06" />
      {/* Traffic dots */}
      <circle cx="87"  cy="41" r="4" fill="#ff5f56" opacity="0.2" />
      <circle cx="100" cy="41" r="4" fill="#ffbd2e" opacity="0.18" />
      <circle cx="113" cy="41" r="4" fill="#27c93f" opacity="0.18" />
      {/* Tab pills */}
      <rect x="128" y="34" width="60" height="14" rx="4" fill="rgba(0,212,255,0.07)" />
      <rect x="194" y="34" width="50" height="14" rx="4" fill="rgba(0,212,255,0.03)" />
      <text x="158" y="45" textAnchor="middle" fontSize="6" fill="#00d4ff" opacity="0.3" fontFamily="monospace">page.tsx</text>
      <text x="219" y="45" textAnchor="middle" fontSize="6" fill="#00d4ff" opacity="0.2" fontFamily="monospace">api.ts</text>

      {/* ── Line-number gutter ── */}
      <line x1="86" y1="52" x2="86" y2="238" stroke="#00d4ff" strokeWidth="0.6" opacity="0.05" />
      {[62,78,94,110,126,142,158,174,190,206].map((y, i) => (
        <text key={y} x="83" y={y} textAnchor="end" fontSize="6" fill="#00d4ff" opacity="0.14" fontFamily="monospace">{i+1}</text>
      ))}

      {/* ── Active line highlight ── */}
      <rect x="87" y="85" width="320" height="13" rx="2" fill="rgba(0,212,255,0.05)" />
      <rect x="87" y="133" width="320" height="13" rx="2" fill="rgba(0,212,255,0.04)" />

      {/* ── Code tokens ── */}
      {tokens.map(([x, y, w, color, opacity]) => (
        <rect key={`${x}-${y}`} x={x} y={y - 8} width={w} height="8" rx="1.5" fill={color} opacity={opacity} />
      ))}

      {/* Blinking cursor */}
      <rect x="96" y="214" width="5" height="10" rx="1" fill="#00d4ff" opacity="0.5" />

      {/* ── Hinge ── */}
      <rect x="56" y="250" width="368" height="8" rx="2" stroke="#00d4ff" strokeWidth="0.8" opacity="0.07" fill="rgba(0,212,255,0.02)" />

      {/* ── Base ── */}
      <path d="M18 258 L462 258 L442 312 L38 312 Z" stroke="#00d4ff" strokeWidth="1.5" opacity="0.07" fill="none" />

      {/* ── Keyboard rows (3 staggered rows of keys) ── */}
      {[0, 1, 2].map(row =>
        Array.from({ length: row === 2 ? 8 : 10 }, (_, col) => (
          <rect
            key={`k${row}-${col}`}
            x={(row === 2 ? 82 : 62) + col * 34 + row * 3}
            y={264 + row * 12}
            width="26" height="9" rx="2"
            stroke="#00d4ff" strokeWidth="0.7"
            fill="rgba(0,212,255,0.012)"
            opacity="0.08"
          />
        ))
      )}

      {/* ── Touchpad ── */}
      <rect x="176" y="276" width="128" height="28" rx="5" stroke="#00d4ff" strokeWidth="0.8" opacity="0.07" fill="rgba(0,212,255,0.01)" />
      <line x1="240" y1="276" x2="240" y2="304" stroke="#00d4ff" strokeWidth="0.4" opacity="0.05" />

      {/* ── Bottom circuit traces ── */}
      <line x1="38"  y1="320" x2="140" y2="320" stroke="#00d4ff" strokeWidth="0.7" opacity="0.06" />
      <line x1="140" y1="320" x2="140" y2="330" stroke="#00d4ff" strokeWidth="0.7" opacity="0.06" />
      <line x1="340" y1="320" x2="442" y2="320" stroke="#00d4ff" strokeWidth="0.7" opacity="0.06" />
      <circle cx="140" cy="320" r="2" fill="#00d4ff" opacity="0.12" />
      <circle cx="340" cy="320" r="2" fill="#00d4ff" opacity="0.12" />
    </svg>
  )
})

// ─── Desktop: right detail panel ─────────────────────────────────────────────
function DetailsPanel({ job }: Readonly<{ job: ExperienceType }>) {
  return (
    <motion.div
      key={job.id}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -10 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col gap-5"
    >
      <div>
        <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">{job.role}</h3>
        <p className="mt-1 font-body text-sm text-[var(--text-muted)]">
          {job.company}&nbsp;&nbsp;·&nbsp;&nbsp;{job.period}&nbsp;&nbsp;·&nbsp;&nbsp;{job.location}
        </p>
      </div>
      <ul className="flex flex-col gap-3">
        {job.bullets.map((bullet, i) => (
          <motion.li
            key={bullet}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: i * 0.07, ease: 'easeOut' }}
            className="flex items-start gap-3 font-body text-sm leading-relaxed text-[var(--text-muted)]"
          >
            <span className="mt-[2px] shrink-0 text-[#00d4ff] text-xs">▸</span>
            {bullet}
          </motion.li>
        ))}
      </ul>
    </motion.div>
  )
}

// ─── Mobile: accordion item ───────────────────────────────────────────────────
function AccordionItem({
  job,
  isOpen,
  onToggle,
  index,
}: Readonly<{
  job: ExperienceType
  isOpen: boolean
  onToggle: () => void
  index: number
}>) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.1 }}
      className="relative pl-8"
    >
      {/* Timeline dot */}
      <div className="absolute left-0 top-[22px] -translate-x-[5px]">
        <motion.div
          animate={isOpen ? { scale: 1.4 } : { scale: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="h-3 w-3 rounded-full border-2 border-[#00d4ff] bg-[var(--background)]"
          style={isOpen ? { boxShadow: '0 0 10px rgba(0,212,255,0.5)' } : {}}
        />
        {isOpen && (
          <motion.div
            className="absolute inset-0 rounded-full bg-[#00d4ff] opacity-30"
            animate={{ scale: [1, 1.8, 1] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}
      </div>

      {/* Header row */}
      <button
        onClick={onToggle}
        data-cursor-hover
        className="flex w-full items-start justify-between gap-4 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00d4ff]/70 rounded"
      >
        <div>
          <p className="font-display font-bold text-[var(--text-primary)]">{job.role}</p>
          <p className="mt-0.5 font-body text-sm text-[#00d4ff]">{job.company}</p>
          <p className="mt-0.5 font-body text-xs text-[var(--text-muted)]">{job.period} · {job.location}</p>
        </div>
        <span className="mt-1 shrink-0 text-lg font-light text-[var(--text-muted)]">
          {isOpen ? '−' : '+'}
        </span>
      </button>

      {/* Expandable bullets */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <ul className="flex flex-col gap-2.5 pb-5">
              {job.bullets.map((bullet, i) => (
                <motion.li
                  key={bullet}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.28 }}
                  className="flex items-start gap-2.5 font-body text-sm leading-relaxed text-[var(--text-muted)]"
                >
                  <span className="mt-[2px] shrink-0 text-[#00d4ff] text-xs">▸</span>
                  {bullet}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

// ─── Main component ───────────────────────────────────────────────────────────
export default function Experience() {
  const [activeId, setActiveId]   = useState(experience[0].id)
  const [openId,   setOpenId]     = useState<string | null>(experience[0].id)
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  const activeJob = experience.find((e) => e.id === activeId) ?? experience[0]

  return (
    <SectionWrapper
      id="experience"
      className="relative overflow-hidden py-28 px-6 md:px-12"
    >
      {/* ── Background laptop illustration ──────────────────────── */}
      <div className="pointer-events-none absolute -right-16 top-1/2 -translate-y-1/2 z-0">
        <ParallaxLayer speed={0.1}>
          <LaptopIllustration />
        </ParallaxLayer>
      </div>

      <div ref={ref} className="relative z-10 mx-auto max-w-6xl">
        {/* Section label */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
          className="mb-3 font-body text-sm font-semibold uppercase tracking-[0.2em] text-[#00d4ff]"
        >
          — Where I've Worked
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-14 font-display text-4xl font-black text-[var(--text-primary)] md:text-5xl"
        >
          Work Experience
        </motion.h2>

        {/* ── DESKTOP: two-panel layout ────────────────────────── */}
        <div className="hidden md:grid md:grid-cols-[220px_1fr] gap-10">
          {/* Left tab list */}
          <ul className="flex flex-col gap-1 border-l border-white/8">
            {experience.map((job, i) => {
              const isActive = job.id === activeId;
              return (
                <motion.li
                  key={job.id}
                  initial={{ opacity: 0, x: -16 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                >
                  <button
                    onClick={() => setActiveId(job.id)}
                    data-cursor-hover
                    className={`w-full pl-5 pr-3 py-4 text-left border-l-2 transition-all duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#00d4ff]/70 ${
                      isActive
                        ? "border-[#00d4ff] bg-[#00d4ff]/10 text-[#00d4ff]"
                        : "border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-white/3"
                    }`}
                  >
                    <p className="font-body font-medium text-sm leading-snug">
                      {job.company}
                    </p>
                    <p className="font-body text-xs opacity-70 mt-0.5">
                      {job.period}
                    </p>
                  </button>
                </motion.li>
              );
            })}
          </ul>

          {/* Right details panel */}
          <div className="min-h-[280px] rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-8">
            <AnimatePresence mode="wait">
              <DetailsPanel key={activeJob.id} job={activeJob} />
            </AnimatePresence>
          </div>
        </div>

        {/* ── MOBILE: accordion with timeline ─────────────────── */}
        <div className="relative md:hidden">
          {/* Vertical timeline line */}
          <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-[#00d4ff]/50 via-[#00d4ff]/20 to-transparent" />

          <div className="flex flex-col divide-y divide-white/5">
            {experience.map((job, i) => (
              <AccordionItem
                key={job.id}
                job={job}
                index={i}
                isOpen={openId === job.id}
                onToggle={() => setOpenId(openId === job.id ? null : job.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

