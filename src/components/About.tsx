import { useEffect, useRef, useState, memo } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import SectionWrapper from './SectionWrapper'
import ParallaxLayer from './ParallaxLayer'

// ─── useCountUp hook ─────────────────────────────────────────────────────────
function useCountUp(target: number, duration = 1500, startCounting = false) {
  const [value, setValue] = useState(0)
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    if (!startCounting) return
    const startTime = performance.now()

    const tick = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      // ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.floor(eased * target))
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick)
      } else {
        setValue(target)
      }
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current) }
  }, [target, duration, startCounting])

  return value
}

// ─── Stat card ───────────────────────────────────────────────────────────────
interface StatCardProps {
  targetValue: number
  suffix: string
  label: string
  delay: number
  parentInView: boolean
}

function StatCard({ targetValue, suffix, label, delay, parentInView }: StatCardProps) {
  const count = useCountUp(targetValue, 1500, parentInView)

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={parentInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay }}
      whileHover={{ scale: 1.02 }}
      className="group rounded-2xl border border-white/5 bg-[#111118] p-6 transition-colors duration-300 hover:border-[#00d4ff]/40 cursor-default"
      data-cursor-hover
    >
      <p className="font-display font-black text-5xl text-[#00d4ff] leading-none">
        {count}{suffix}
      </p>
      <p className="mt-2 text-sm text-[#8888aa]">{label}</p>
    </motion.div>
  )
}

// ─── Tech icon pill ───────────────────────────────────────────────────────────
function TechPill({ label, icon }: { label: string; icon: React.ReactNode }) {
  return (
    <motion.span
      whileHover={{ scale: 1.08 }}
      className="flex items-center gap-1.5 rounded-full border border-white/10 bg-[#111118] px-3 py-1.5 text-xs text-[#8888aa] transition-colors duration-200 hover:border-[#00d4ff]/30 hover:text-[#00d4ff] cursor-default"
      data-cursor-hover
    >
      {icon}
      {label}
    </motion.span>
  )
}

// ─── Background hex/circuit illustration ─────────────────────────────────────
const CircuitIllustration = memo(function CircuitIllustration() {
  return (
    <svg
      width="520"
      height="520"
      viewBox="0 0 520 520"
      fill="none"
      aria-hidden="true"
      className="select-none"
    >
      {/* Concentric hexagons */}
      {[200, 160, 120, 80, 44].map((r, i) => (
        <polygon
          key={i}
          points={Array.from({ length: 6 }, (_, k) => {
            const angle = (Math.PI / 180) * (60 * k - 30)
            return `${260 + r * Math.cos(angle)},${260 + r * Math.sin(angle)}`
          }).join(' ')}
          stroke="#00d4ff"
          strokeWidth="1"
          opacity={0.04 + i * 0.01}
          fill="none"
        />
      ))}
      {/* Circuit lines */}
      <line x1="260" y1="60"  x2="260" y2="0"   stroke="#00d4ff" strokeWidth="1" opacity="0.06" />
      <line x1="260" y1="460" x2="260" y2="520" stroke="#00d4ff" strokeWidth="1" opacity="0.06" />
      <line x1="60"  y1="260" x2="0"   y2="260" stroke="#00d4ff" strokeWidth="1" opacity="0.06" />
      <line x1="460" y1="260" x2="520" y2="260" stroke="#00d4ff" strokeWidth="1" opacity="0.06" />
      {/* Diagonal traces */}
      <line x1="160" y1="160" x2="80"  y2="80"  stroke="#00d4ff" strokeWidth="0.8" opacity="0.05" />
      <line x1="360" y1="160" x2="440" y2="80"  stroke="#00d4ff" strokeWidth="0.8" opacity="0.05" />
      <line x1="160" y1="360" x2="80"  y2="440" stroke="#00d4ff" strokeWidth="0.8" opacity="0.05" />
      <line x1="360" y1="360" x2="440" y2="440" stroke="#00d4ff" strokeWidth="0.8" opacity="0.05" />
      {/* Corner dots */}
      {[
        [80, 80], [440, 80], [80, 440], [440, 440],
        [260, 60], [260, 460], [60, 260], [460, 260],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="3" fill="#00d4ff" opacity="0.08" />
      ))}
    </svg>
  )
})

// ─── Highlighted inline text ─────────────────────────────────────────────────
function Hi({ children }: { children: React.ReactNode }) {
  return <span className="font-medium text-[#f0f0ff]">{children}</span>
}

// ─── Main component ──────────────────────────────────────────────────────────
export default function About() {
  const { ref: triggerRef, inView } = useInView({ threshold: 0.15, triggerOnce: true })

  return (
    <SectionWrapper id="about" className="relative overflow-hidden py-28 px-6 md:px-12">
      {/* ── Background circuit illustration ─────────────────────── */}
      <div className="pointer-events-none absolute -right-24 top-1/2 -translate-y-1/2 z-0 opacity-60">
        <ParallaxLayer speed={0.15}>
          <CircuitIllustration />
        </ParallaxLayer>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Section label */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mb-12 font-body text-sm font-semibold uppercase tracking-[0.2em] text-[#00d4ff]"
        >
          — About Me
        </motion.p>

        <div
          ref={triggerRef}
          className="grid grid-cols-1 gap-16 md:grid-cols-[40fr_60fr] md:gap-20 items-start"
        >
          {/* ── LEFT — Stats + tech stack ──────────────────────── */}
          <div className="flex flex-col gap-4">
            {/* Stat cards */}
            <StatCard targetValue={6}  suffix="+" label="Years of Experience"  delay={0.0} parentInView={inView} />
            <StatCard targetValue={4}  suffix=""  label="Companies Worked At"  delay={0.1} parentInView={inView} />
            <StatCard targetValue={10} suffix="+" label="Projects Shipped"     delay={0.2} parentInView={inView} />

            {/* Currently working with */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-2"
            >
              <p className="mb-3 text-xs uppercase tracking-[0.15em] text-[#8888aa]">
                Currently working with
              </p>
              <div className="flex flex-wrap gap-2">
                <TechPill
                  label="React"
                  icon={
                    <svg width="14" height="14" viewBox="0 0 40 40" fill="none" aria-hidden="true">
                      <ellipse cx="20" cy="20" rx="17" ry="6.5" stroke="currentColor" strokeWidth="2" transform="rotate(0 20 20)" />
                      <ellipse cx="20" cy="20" rx="17" ry="6.5" stroke="currentColor" strokeWidth="2" transform="rotate(60 20 20)" />
                      <ellipse cx="20" cy="20" rx="17" ry="6.5" stroke="currentColor" strokeWidth="2" transform="rotate(120 20 20)" />
                      <circle cx="20" cy="20" r="2.5" fill="currentColor" />
                    </svg>
                  }
                />
                <TechPill
                  label="TypeScript"
                  icon={
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <rect width="14" height="14" rx="2" fill="currentColor" opacity="0.2" />
                      <text x="2" y="11" fontSize="9" fontWeight="bold" fill="currentColor" fontFamily="monospace">TS</text>
                    </svg>
                  }
                />
                <TechPill
                  label="Node.js"
                  icon={
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <polygon points="7,1 13,4.5 13,9.5 7,13 1,9.5 1,4.5" stroke="currentColor" strokeWidth="1.2" fill="none" />
                      <text x="3.5" y="10" fontSize="6" fontWeight="bold" fill="currentColor" fontFamily="monospace">JS</text>
                    </svg>
                  }
                />
                <TechPill
                  label="Docker"
                  icon={
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <rect x="1" y="5" width="3" height="3" rx="0.4" stroke="currentColor" strokeWidth="1" />
                      <rect x="5" y="5" width="3" height="3" rx="0.4" stroke="currentColor" strokeWidth="1" />
                      <rect x="9" y="5" width="3" height="3" rx="0.4" stroke="currentColor" strokeWidth="1" />
                      <rect x="5" y="1" width="3" height="3" rx="0.4" stroke="currentColor" strokeWidth="1" />
                      <path d="M1 9.5 C1 11.5 13 11.5 13 9.5" stroke="currentColor" strokeWidth="1" fill="none" />
                    </svg>
                  }
                />
              </div>
            </motion.div>
          </div>

          {/* ── RIGHT — Bio text ────────────────────────────────── */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
              className="space-y-5 font-body text-base leading-relaxed text-[#8888aa]"
            >
              <p>
                I'm Azeez Adediran, a results-driven Frontend Developer based in Kuala Lumpur
                with 6 years of experience crafting seamless, performant web applications. I
                specialise in <Hi>React.js ecosystems</Hi> — from architecting scalable{' '}
                <Hi>Mono-repo</Hi> and <Hi>Micro-frontend</Hi> systems to building dynamic,
                JSON-driven interfaces.
              </p>
              <p>
                I've had the privilege of working across diverse teams — collaborating with data
                engineers on <Hi>Gen AI</Hi> products at Userdata Sdn Bhd, building insurance
                platforms at Etiqa, and shipping dashboards at Nryde. I bring both technical depth
                and a product mindset to every project I touch.
              </p>
              <p>
                Outside of code, I'm passionate about the tech community (you'll find me at meetups)
                and I unwind with football. I'm currently open to full-time roles and exciting
                freelance collaborations.
              </p>
            </motion.div>

            {/* Download CV */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-8"
            >
              <a
                href="/cv-azeez-adediran.pdf"
                download
                data-cursor-hover
                className="inline-flex items-center rounded-full border border-white/20 px-7 py-3 font-body text-white transition-all duration-200 hover:border-[#00d4ff]/60 hover:text-[#00d4ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00d4ff]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0f]"
              >
                Download CV
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}

