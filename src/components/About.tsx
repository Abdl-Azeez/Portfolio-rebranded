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

function StatCard({
  targetValue,
  suffix,
  label,
  delay,
  parentInView,
}: Readonly<StatCardProps>) {
  const count = useCountUp(targetValue, 1500, parentInView);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={parentInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay }}
      whileHover={{ scale: 1.02 }}
      className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-6 transition-colors duration-300 hover:border-[#00d4ff]/40 cursor-default"
      data-cursor-hover
    >
      <p className="font-display font-black text-5xl text-[#00d4ff] leading-none">
        {count}
        {suffix}
      </p>
      <p className="mt-2 text-sm text-[var(--text-muted)]">{label}</p>
    </motion.div>
  );
}

// ─── Tech icon pill ───────────────────────────────────────────────────────────
function TechPill({ label, icon }: Readonly<{ label: string; icon: React.ReactNode }>) {
  return (
    <motion.span
      whileHover={{ scale: 1.08 }}
      className="flex items-center gap-1.5 rounded-full border border-[var(--border-mid)] bg-[var(--surface)] px-3 py-1.5 text-xs text-[var(--text-muted)] transition-colors duration-200 hover:border-[#00d4ff]/30 hover:text-[#00d4ff] cursor-default"
      data-cursor-hover
    >
      {icon}
      {label}
    </motion.span>
  );
}

// ─── Background hex/circuit illustration ─────────────────────────────────────
const CircuitIllustration = memo(function CircuitIllustration() {
  // 6-fold hex tiling positions (offset grid)
  const hexCenters = [
    [260, 260],
    [260, 150],
    [260, 370],
    [165, 205],
    [165, 315],
    [355, 205],
    [355, 315],
    [165, 96],
    [165, 424],
    [355, 96],
    [355, 424],
    [260, 40],
    [260, 480],
    [70, 260],
    [450, 260],
    [70, 150],
    [70, 370],
    [450, 150],
    [450, 370],
  ] as [number, number][];

  const hexPath = (cx: number, cy: number, r: number) =>
    Array.from({ length: 6 }, (_, k) => {
      const a = (Math.PI / 3) * k - Math.PI / 6;
      return `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`;
    }).join(" ");

  // Sparse circuit-trace network
  const traces: [number, number, number, number, string][] = [
    // main-cross
    [260, 40, 260, 480, "#00d4ff"],
    [70, 260, 450, 260, "#00d4ff"],
    // diagonals
    [70, 150, 165, 205, "#00d4ff"],
    [70, 370, 165, 315, "#00d4ff"],
    [450, 150, 355, 205, "#00d4ff"],
    [450, 370, 355, 315, "#00d4ff"],
    // inner ring connections
    [165, 205, 260, 150, "#4da6ff"],
    [355, 205, 260, 150, "#4da6ff"],
    [165, 315, 260, 370, "#4da6ff"],
    [355, 315, 260, 370, "#4da6ff"],
    [165, 205, 165, 315, "#00d4ff"],
    [355, 205, 355, 315, "#00d4ff"],
    // elbow traces
    [165, 205, 70, 205, "#00d4ff"],
    [355, 205, 450, 205, "#00d4ff"],
    [165, 315, 70, 315, "#00d4ff"],
    [355, 315, 450, 315, "#00d4ff"],
    // center spurs
    [260, 260, 165, 205, "#4da6ff"],
    [260, 260, 355, 205, "#4da6ff"],
    [260, 260, 165, 315, "#4da6ff"],
    [260, 260, 355, 315, "#4da6ff"],
    [260, 260, 260, 150, "#4da6ff"],
    [260, 260, 260, 370, "#4da6ff"],
  ];

  const pads: [number, number, number][] = [
    [260, 260, 5],
    [260, 150, 3.5],
    [260, 370, 3.5],
    [165, 205, 3],
    [355, 205, 3],
    [165, 315, 3],
    [355, 315, 3],
    [260, 40, 2.5],
    [260, 480, 2.5],
    [70, 260, 2.5],
    [450, 260, 2.5],
    [70, 150, 2],
    [70, 370, 2],
    [450, 150, 2],
    [450, 370, 2],
  ];

  return (
    <svg
      width="520"
      height="520"
      viewBox="0 0 520 520"
      fill="none"
      aria-hidden="true"
      className="select-none"
    >
      <defs>
        <radialGradient id="circ-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#00d4ff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="260" cy="260" rx="220" ry="220" fill="url(#circ-glow)" />

      {/* Hex tiling outline */}
      {hexCenters.map(([cx, cy], i) => {
        const baseSize = i < 7 ? 44 : 34
        const hexSize = i === 0 ? 55 : baseSize
        const baseOpacity = i < 7 ? 0.07 : 0.04
        const hexOpacity = i === 0 ? 0.14 : baseOpacity
        return (
          <polygon
            key={`${cx}-${cy}`}
            points={hexPath(cx, cy, hexSize)}
            stroke="#00d4ff"
            strokeWidth={i === 0 ? 1.2 : 0.8}
            opacity={hexOpacity}
            fill="none"
          />
        )
      })}

      {/* Circuit traces */}
      {traces.map(([x1, y1, x2, y2, color]) => (
        <line
          key={`${x1}-${y1}-${x2}`}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke={color}
          strokeWidth="0.8"
          opacity="0.07"
        />
      ))}

      {/* Solder pads */}
      {pads.map(([cx, cy, r], i) => (
        <g key={`pad-${cx}-${cy}`}>
          <circle
            cx={cx}
            cy={cy}
            r={r + 4}
            stroke="#00d4ff"
            strokeWidth="0.5"
            opacity="0.06"
          />
          <circle
            cx={cx}
            cy={cy}
            r={r}
            fill="#00d4ff"
            opacity={i === 0 ? 0.35 : 0.15}
          />
        </g>
      ))}

      {/* Corner registration marks */}
      {[
        [16, 16],
        [504, 16],
        [16, 504],
        [504, 504],
      ].map(([x, y]) => (
        <g key={`reg-${x}-${y}`}>
          <rect
            x={x - 8}
            y={y - 8}
            width="16"
            height="16"
            stroke="#00d4ff"
            strokeWidth="0.6"
            opacity="0.08"
            fill="none"
          />
          <circle cx={x} cy={y} r="2" fill="#00d4ff" opacity="0.12" />
        </g>
      ))}

      {/* Outer boundary dashed ring */}
      <circle
        cx="260"
        cy="260"
        r="248"
        stroke="#00d4ff"
        strokeWidth="0.5"
        strokeDasharray="6 10"
        opacity="0.05"
      />
    </svg>
  );
});

// ─── Highlighted inline text ─────────────────────────────────────────────────
function Hi({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <span className="font-medium text-[var(--text-primary)]">{children}</span>
  );
}

// ─── Main component ──────────────────────────────────────────────────────────
export default function About() {
  const { ref: triggerRef, inView } = useInView({
    threshold: 0.15,
    triggerOnce: true,
  });

  return (
    <SectionWrapper
      id="about"
      className="relative overflow-hidden py-28 px-6 md:px-12"
    >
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
            <StatCard
              targetValue={6}
              suffix="+"
              label="Years of Experience"
              delay={0}
              parentInView={inView}
            />
            <StatCard
              targetValue={4}
              suffix=""
              label="Companies Worked At"
              delay={0.1}
              parentInView={inView}
            />
            <StatCard
              targetValue={10}
              suffix="+"
              label="Projects Shipped"
              delay={0.2}
              parentInView={inView}
            />

            {/* Currently working with */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-2"
            >
              <p className="mb-3 text-xs uppercase tracking-[0.15em] text-[var(--text-muted)]">
                Currently working with
              </p>
              <div className="flex flex-wrap gap-2">
                <TechPill
                  label="React"
                  icon={
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 40 40"
                      fill="none"
                      aria-hidden="true"
                    >
                      <ellipse
                        cx="20"
                        cy="20"
                        rx="17"
                        ry="6.5"
                        stroke="currentColor"
                        strokeWidth="2"
                        transform="rotate(0 20 20)"
                      />
                      <ellipse
                        cx="20"
                        cy="20"
                        rx="17"
                        ry="6.5"
                        stroke="currentColor"
                        strokeWidth="2"
                        transform="rotate(60 20 20)"
                      />
                      <ellipse
                        cx="20"
                        cy="20"
                        rx="17"
                        ry="6.5"
                        stroke="currentColor"
                        strokeWidth="2"
                        transform="rotate(120 20 20)"
                      />
                      <circle cx="20" cy="20" r="2.5" fill="currentColor" />
                    </svg>
                  }
                />
                <TechPill
                  label="TypeScript"
                  icon={
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      aria-hidden="true"
                    >
                      <rect
                        width="14"
                        height="14"
                        rx="2"
                        fill="currentColor"
                        opacity="0.2"
                      />
                      <text
                        x="2"
                        y="11"
                        fontSize="9"
                        fontWeight="bold"
                        fill="currentColor"
                        fontFamily="monospace"
                      >
                        TS
                      </text>
                    </svg>
                  }
                />
                <TechPill
                  label="Node.js"
                  icon={
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      aria-hidden="true"
                    >
                      <polygon
                        points="7,1 13,4.5 13,9.5 7,13 1,9.5 1,4.5"
                        stroke="currentColor"
                        strokeWidth="1.2"
                        fill="none"
                      />
                      <text
                        x="3.5"
                        y="10"
                        fontSize="6"
                        fontWeight="bold"
                        fill="currentColor"
                        fontFamily="monospace"
                      >
                        JS
                      </text>
                    </svg>
                  }
                />
                <TechPill
                  label="Docker"
                  icon={
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      aria-hidden="true"
                    >
                      <rect
                        x="1"
                        y="5"
                        width="3"
                        height="3"
                        rx="0.4"
                        stroke="currentColor"
                        strokeWidth="1"
                      />
                      <rect
                        x="5"
                        y="5"
                        width="3"
                        height="3"
                        rx="0.4"
                        stroke="currentColor"
                        strokeWidth="1"
                      />
                      <rect
                        x="9"
                        y="5"
                        width="3"
                        height="3"
                        rx="0.4"
                        stroke="currentColor"
                        strokeWidth="1"
                      />
                      <rect
                        x="5"
                        y="1"
                        width="3"
                        height="3"
                        rx="0.4"
                        stroke="currentColor"
                        strokeWidth="1"
                      />
                      <path
                        d="M1 9.5 C1 11.5 13 11.5 13 9.5"
                        stroke="currentColor"
                        strokeWidth="1"
                        fill="none"
                      />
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
              transition={{
                duration: 0.6,
                ease: [0.16, 1, 0.3, 1],
                delay: 0.15,
              }}
              className="space-y-5 font-body text-base leading-relaxed text-[var(--text-muted)]"
            >
              <p>
                I'm Azeez Adediran, a results-driven Frontend Developer based in
                Kuala Lumpur with 6 years of experience crafting seamless,
                performant web applications. I specialise in{" "}
                <Hi>React.js ecosystems</Hi> — from architecting scalable{" "}
                <Hi>Mono-repo</Hi> and <Hi>Micro-frontend</Hi> systems to
                building dynamic, JSON-driven interfaces.
              </p>
              <p>
                I've had the privilege of working across diverse teams —
                collaborating with data engineers on <Hi>Gen AI</Hi> products at
                Userdata Sdn Bhd, building insurance platforms at Etiqa, and
                shipping dashboards at Nryde. I bring both technical depth and a
                product mindset to every project I touch.
              </p>
              <p>
                Outside of code, I'm passionate about the tech community (you'll
                find me at meetups) and I unwind with football. I'm currently
                open to full-time roles and exciting freelance collaborations.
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
                className="inline-flex items-center rounded-full border border-[var(--border-mid)] px-7 py-3 font-body text-[var(--text-primary)] transition-all duration-200 hover:border-[#00d4ff]/60 hover:text-[#00d4ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00d4ff]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
              >
                Download CV
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

