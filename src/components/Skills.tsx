import { memo } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import SectionWrapper from './SectionWrapper'
import ParallaxLayer from './ParallaxLayer'
import { skills, skillCategories } from '@/data/skills'

// ─── Category display labels ─────────────────────────────────────────────────
const CATEGORY_LABELS: Record<string, string> = {
  'Core Frontend':  'Core Frontend',
  'Styling':        'Styling',
  'Backend/Other':  'Backend / Runtime',
  'Tools':          'Dev Tools',
}

// ─── Currently exploring ─────────────────────────────────────────────────────
const EXPLORING = [
  "NestJS",
  "FastAPI",
  "Express.js",
  "PostgreSQL",
  "Redis",
  "GraphQL",
  "Prisma",
];

// ─── Neural-net / AI-graph illustration (replaces plain node graph) ──────────
const NodeGraphIllustration = memo(function NodeGraphIllustration() {
  // Three columns of neurons connected densely (input → hidden → output)
  const inputLayer  = [80, 130, 180, 230, 280, 330, 380].map(cy => ({ cx: 110, cy }))
  const hiddenA     = [95, 155, 215, 275, 335, 395].map(cy => ({ cx: 230, cy }))
  const hiddenB     = [110, 180, 250, 310, 370].map(cy => ({ cx: 350, cy }))
  const outputLayer = [145, 220, 295, 365].map(cy => ({ cx: 460, cy }))

  return (
    <svg width="560" height="480" viewBox="0 0 560 480" fill="none" aria-hidden="true" className="select-none">
      <defs>
        <radialGradient id="nw-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#00d4ff" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Background glow blob */}
      <ellipse cx="280" cy="240" rx="240" ry="200" fill="url(#nw-glow)" />

      {/* input → hiddenA */}
      {inputLayer.map((a, ai) =>
        hiddenA.map((b, bi) => (
          <line key={`ia-${ai}-${bi}`} x1={a.cx} y1={a.cy} x2={b.cx} y2={b.cy}
            stroke="#00d4ff" strokeWidth="0.5"
            opacity={0.025 + (ai + bi) % 4 * 0.008} />
        ))
      )}
      {/* hiddenA → hiddenB */}
      {hiddenA.map((a, ai) =>
        hiddenB.map((b, bi) => (
          <line key={`ab-${ai}-${bi}`} x1={a.cx} y1={a.cy} x2={b.cx} y2={b.cy}
            stroke="#00d4ff" strokeWidth="0.5"
            opacity={0.03 + (ai + bi) % 3 * 0.01} />
        ))
      )}
      {/* hiddenB → output */}
      {hiddenB.map((a, ai) =>
        outputLayer.map((b, bi) => (
          <line key={`bo-${ai}-${bi}`} x1={a.cx} y1={a.cy} x2={b.cx} y2={b.cy}
            stroke="#00d4ff" strokeWidth="0.7"
            opacity={0.04 + (ai + bi) % 3 * 0.012} />
        ))
      )}

      {/* Input nodes */}
      {inputLayer.map((n, i) => (
        <g key={`${n.cx}-${n.cy}`}>
          <circle cx={n.cx} cy={n.cy} r="7" fill="#0a0a0f" stroke="#00d4ff" strokeWidth="1" opacity="0.35" />
          <circle cx={n.cx} cy={n.cy} r="3" fill="#00d4ff" opacity="0.25" />
        </g>
      ))}
      {/* Hidden-A nodes */}
      {hiddenA.map((n, i) => (
        <g key={`${n.cx}-${n.cy}`}>
          <circle cx={n.cx} cy={n.cy} r="8" fill="#0a0a0f" stroke="#00d4ff" strokeWidth="1.2" opacity="0.45" />
          <circle cx={n.cx} cy={n.cy} r="3.5" fill="#00d4ff" opacity={0.2 + (i % 3) * 0.08} />
        </g>
      ))}
      {/* Hidden-B nodes */}
      {hiddenB.map((n, i) => (
        <g key={`${n.cx}-${n.cy}`}>
          <circle cx={n.cx} cy={n.cy} r="9" fill="#0a0a0f" stroke="#00d4ff" strokeWidth="1.4" opacity="0.55" />
          <circle cx={n.cx} cy={n.cy} r="4" fill="#00d4ff" opacity={0.25 + (i % 3) * 0.1} />
          {/* Glow ring on brightest nodes */}
          {i % 2 === 0 && <circle cx={n.cx} cy={n.cy} r="14" stroke="#00d4ff" strokeWidth="0.6" opacity="0.07" />}
        </g>
      ))}
      {/* Output nodes — brightest */}
      {outputLayer.map((n, i) => (
        <g key={`${n.cx}-${n.cy}`}>
          <circle cx={n.cx} cy={n.cy} r="10" fill="#0a0a0f" stroke="#00d4ff" strokeWidth="1.6" opacity="0.7" />
          <circle cx={n.cx} cy={n.cy} r="5"  fill="#00d4ff" opacity="0.4" />
          <circle cx={n.cx} cy={n.cy} r="16" stroke="#00d4ff" strokeWidth="0.5" opacity="0.08" />
        </g>
      ))}

      {/* Layer labels */}
      <text x="110" y="440" textAnchor="middle" fontSize="8" fill="#00d4ff" opacity="0.18" fontFamily="monospace">INPUT</text>
      <text x="230" y="440" textAnchor="middle" fontSize="8" fill="#00d4ff" opacity="0.14" fontFamily="monospace">HIDDEN</text>
      <text x="350" y="440" textAnchor="middle" fontSize="8" fill="#00d4ff" opacity="0.14" fontFamily="monospace">HIDDEN</text>
      <text x="460" y="440" textAnchor="middle" fontSize="8" fill="#00d4ff" opacity="0.22" fontFamily="monospace">OUTPUT</text>

      {/* Outer decorative ring */}
      <circle cx="280" cy="240" r="230" stroke="#00d4ff" strokeWidth="0.5" opacity="0.02" strokeDasharray="8 12" />
    </svg>
  )
})

// ─── Terminal + circuit-board illustration (top-right) ───────────────────────
const CodeWindowIllustration = memo(function CodeWindowIllustration() {
  return (
    <svg
      width="380"
      height="300"
      viewBox="0 0 380 300"
      fill="none"
      aria-hidden="true"
      className="select-none"
    >
      <defs>
        <radialGradient id="cw-glow" cx="50%" cy="30%" r="60%">
          <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#00d4ff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="0" y="0" width="380" height="300" fill="url(#cw-glow)" />

      {/* ── Window chrome ── */}
      <rect x="1" y="1" width="378" height="298" rx="12" stroke="#00d4ff" strokeWidth="1" opacity="0.12" fill="rgba(0,212,255,0.015)" />
      {/* Title bar */}
      <rect x="1" y="1" width="378" height="34" rx="12" fill="rgba(0,212,255,0.04)" />
      <line x1="1" y1="35" x2="379" y2="35" stroke="#00d4ff" strokeWidth="0.8" opacity="0.08" />
      {/* Traffic dots */}
      <circle cx="22" cy="18" r="5" fill="#ff5f56" opacity="0.25" />
      <circle cx="38" cy="18" r="5" fill="#ffbd2e" opacity="0.2" />
      <circle cx="54" cy="18" r="5" fill="#27c93f" opacity="0.2" />
      {/* Title text */}
      <text x="190" y="23" textAnchor="middle" fontSize="9" fill="#00d4ff" opacity="0.3" fontFamily="monospace" letterSpacing="1">terminal — zsh</text>

      {/* ── Sidebar (file tree) ── */}
      <rect x="1" y="35" width="72" height="263" fill="rgba(0,212,255,0.015)" />
      <line x1="73" y1="35" x2="73" y2="298" stroke="#00d4ff" strokeWidth="0.6" opacity="0.06" />
      {/* File-tree entries */}
      {[
        { y: 55,  indent: 0, w: 50, label: 'src/' },
        { y: 70,  indent: 8, w: 42, label: 'app/' },
        { y: 85,  indent: 16,w: 36, label: 'page.tsx' },
        { y: 100, indent: 16,w: 30, label: 'layout.' },
        { y: 115, indent: 8, w: 44, label: 'compon/' },
        { y: 130, indent: 16,w: 34, label: 'Hero.tsx' },
        { y: 145, indent: 8, w: 40, label: 'api/' },
        { y: 160, indent: 16,w: 32, label: 'route.ts' },
        { y: 175, indent: 0, w: 52, label: 'public/' },
        { y: 190, indent: 0, w: 48, label: 'package' },
      ].map((f, i) => (
        <g key={f.y}>
          <rect x={6 + f.indent} y={f.y - 9} width={f.w} height="10" rx="1"
            fill="#00d4ff" opacity={i === 2 ? 0.14 : 0.04} />
        </g>
      ))}

      {/* ── Main code area ── */}
      {/* Prompt lines */}
      <text x="88" y="58"  fontSize="8" fill="#00d4ff" opacity="0.45" fontFamily="monospace">$</text>
      <rect x="96" y="50" width="80" height="8" rx="1" fill="#00d4ff" opacity="0.15" />
      <rect x="180" y="50" width="50" height="8" rx="1" fill="#4da6ff" opacity="0.08" />

      {/* Highlighted active line */}
      <rect x="82" y="65" width="282" height="11" rx="2" fill="rgba(0,212,255,0.06)" />
      <text x="88" y="74" fontSize="8" fill="#00d4ff" opacity="0.5" fontFamily="monospace">const</text>
      <rect x="114" y="67" width="40" height="7" rx="1" fill="#00d4ff" opacity="0.2" />
      <rect x="158" y="67" width="10" height="7" rx="1" fill="#4da6ff" opacity="0.15" />
      <rect x="172" y="67" width="60" height="7" rx="1" fill="#00d4ff" opacity="0.12" />

      {/* Code lines */}
      {[
        { x: 88,  y: 90,  w: 120, c: '#00d4ff', o: 0.1 },
        { x: 98,  y: 90,  w: 60,  c: '#4da6ff', o: 0.07 },
        { x: 88,  y: 106, w: 90,  c: '#00d4ff', o: 0.12 },
        { x: 182, y: 106, w: 110, c: '#4da6ff', o: 0.08 },
        { x: 98,  y: 122, w: 140, c: '#00d4ff', o: 0.09 },
        { x: 88,  y: 138, w: 70,  c: '#00d4ff', o: 0.11 },
        { x: 162, y: 138, w: 80,  c: '#4da6ff', o: 0.07 },
        { x: 88,  y: 154, w: 200, c: '#00d4ff', o: 0.08 },
        { x: 98,  y: 170, w: 100, c: '#4da6ff', o: 0.1 },
        { x: 202, y: 170, w: 60,  c: '#00d4ff', o: 0.07 },
        { x: 88,  y: 186, w: 55,  c: '#00d4ff', o: 0.13 },
        { x: 147, y: 186, w: 90,  c: '#4da6ff', o: 0.09 },
        { x: 88,  y: 202, w: 170, c: '#00d4ff', o: 0.07 },
        { x: 88,  y: 218, w: 80,  c: '#00d4ff', o: 0.09 },
        { x: 172, y: 218, w: 50,  c: '#4da6ff', o: 0.06 },
      ].map((l) => (
        <rect key={`${l.x}-${l.y}`} x={l.x} y={l.y - 7} width={l.w} height="7" rx="1" fill={l.c} opacity={l.o} />
      ))}

      {/* ── Blinking cursor ── */}
      <rect x="88" y="234" width="6" height="9" rx="1" fill="#00d4ff" opacity="0.55" />

      {/* ── Circuit traces at the bottom ── */}
      <line x1="82"  y1="258" x2="220" y2="258" stroke="#00d4ff" strokeWidth="0.8" opacity="0.06" />
      <line x1="220" y1="258" x2="220" y2="270" stroke="#00d4ff" strokeWidth="0.8" opacity="0.06" />
      <line x1="220" y1="270" x2="340" y2="270" stroke="#00d4ff" strokeWidth="0.8" opacity="0.06" />
      <line x1="150" y1="258" x2="150" y2="248" stroke="#00d4ff" strokeWidth="0.8" opacity="0.05" />
      <line x1="150" y1="248" x2="260" y2="248" stroke="#00d4ff" strokeWidth="0.8" opacity="0.05" />
      <circle cx="220" cy="258" r="2.5" fill="#00d4ff" opacity="0.15" />
      <circle cx="150" cy="258" r="2" fill="#00d4ff" opacity="0.12" />
      <circle cx="340" cy="270" r="3" fill="#00d4ff" opacity="0.12" />
      <circle cx="260" cy="248" r="2" fill="#00d4ff" opacity="0.10" />

      {/* ── Line numbers gutter ── */}
      {[58, 74, 90, 106, 122, 138, 154, 170, 186, 202, 218].map((y, i) => (
        <text key={y} x="78" y={y} fontSize="7" textAnchor="end" fill="#00d4ff" opacity="0.12" fontFamily="monospace">{i + 1}</text>
      ))}
    </svg>
  )
})

// ─── Skill badge ─────────────────────────────────────────────────────────────
function SkillBadge({ name, delay }: Readonly<{ name: string; delay: number }>) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.05 }}
      data-cursor-hover
      className="inline-flex cursor-default select-none items-center rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors duration-200 hover:border-[#00d4ff]/60 hover:text-[#00d4ff]"
      style={{
        transition: 'border-color 0.2s, color 0.2s, box-shadow 0.2s',
      }}
      onMouseEnter={(e) => {
        ;(e.currentTarget as HTMLElement).style.boxShadow = '0 0 16px rgba(0,212,255,0.13)'
      }}
      onMouseLeave={(e) => {
        ;(e.currentTarget as HTMLElement).style.boxShadow = 'none'
      }}
    >
      {name}
    </motion.span>
  )
}

// ─── Exploring badge ─────────────────────────────────────────────────────────
function ExploringBadge({ name, delay }: Readonly<{ name: string; delay: number }>) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.05 }}
      data-cursor-hover
      className="inline-flex cursor-default select-none items-center gap-1.5 rounded-full border border-dashed border-[#00d4ff]/30 bg-[#00d4ff]/5 px-4 py-2 text-sm font-medium text-[var(--text-muted)] transition-colors duration-200 hover:border-[#00d4ff]/60 hover:text-[#00d4ff]"
    >
      <span>🔬</span>
      {name}
    </motion.span>
  )
}

// ─── Main component ───────────────────────────────────────────────────────────
export default function Skills() {
  const { ref, inView } = useInView({ threshold: 0.08, triggerOnce: true })

  // Flatten all skills into a single ordered list for global stagger index
  let globalIndex = 0

  return (
    <SectionWrapper id="skills" className="relative overflow-hidden py-28 px-6 md:px-12">
      {/* ── Background node-graph ─────────────────────────────── */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-0 opacity-80">
        <ParallaxLayer speed={0.05}>
          <NodeGraphIllustration />
        </ParallaxLayer>
      </div>
      {/* ── Code-window illustration — top-right, partially clipped ── */}
      <div className="pointer-events-none absolute -top-8 -right-16 z-0 hidden lg:block opacity-70">
        <ParallaxLayer speed={0.1}>
          <CodeWindowIllustration />
        </ParallaxLayer>
      </div>
      <div ref={ref} className="relative z-10 mx-auto max-w-5xl">
        {/* Section label */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
          className="mb-3 font-body text-sm font-semibold uppercase tracking-[0.2em] text-[#00d4ff]"
        >
          — My Toolkit
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-14 font-display text-4xl font-black text-[var(--text-primary)] md:text-5xl"
        >
          Technologies &amp; Tools
        </motion.h2>

        {/* ── Skill categories ─────────────────────────────────── */}
        <div className="flex flex-col gap-12">
          {skillCategories.map((category) => {
            const categorySkills = skills.filter((s) => s.category === category)

            return (
              <div key={category}>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.15 }}
                  className="mb-4 font-body text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]"
                >
                  {CATEGORY_LABELS[category]}
                </motion.p>
                <div className="flex flex-wrap gap-3">
                  {categorySkills.map((skill) => {
                    const delay = 0.15 + globalIndex++ * 0.05
                    return (
                      <SkillBadge key={skill.name} name={skill.name} delay={delay} />
                    )
                  })}
                </div>
              </div>
            )
          })}

          {/* ── Currently Exploring ──────────────────────────── */}
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="mb-4 font-body text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]"
            >
              Currently Exploring
            </motion.p>
            <div className="flex flex-wrap gap-3">
              {EXPLORING.map((name, i) => (
                <ExploringBadge
                  key={name}
                  name={name}
                  delay={0.2 + globalIndex++ * 0.05 + i * 0.06}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}

