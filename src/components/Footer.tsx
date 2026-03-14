import { useState } from 'react'
import { motion } from 'framer-motion'
import { GithubIcon, LinkedinIcon } from 'lucide-react'

const SOCIALS = [
  { Icon: GithubIcon,   label: 'GitHub',   href: 'https://github.com/Abdl-Azeez'      },
  { Icon: LinkedinIcon, label: 'LinkedIn',  href: 'https://linkedin.com/in/abdl-azeez' },
] as const

// ─── Subtle full-width network-graph background ────────────────────────────
function NetworkGraphBg() {
  const nodes = [
    { cx: 60,  cy: 100 }, { cx: 200, cy: 40  }, { cx: 340, cy: 130 },
    { cx: 480, cy: 60  }, { cx: 600, cy: 140 }, { cx: 720, cy: 50  },
    { cx: 840, cy: 120 }, { cx: 960, cy: 45  }, { cx: 1100,cy: 130 },
    { cx: 1160,cy: 80  }, { cx: 130, cy: 160 }, { cx: 280, cy: 90  },
    { cx: 420, cy: 160 }, { cx: 540, cy: 100 }, { cx: 660, cy: 170 },
    { cx: 780, cy: 100 }, { cx: 920, cy: 160 }, { cx: 1040,cy: 80  },
  ]
  const edges: [number, number][] = [
    [0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],
    [0,10],[1,11],[2,11],[3,12],[4,13],[5,14],[6,15],[7,16],[8,17],
    [10,11],[11,12],[12,13],[13,14],[14,15],[15,16],[16,17],
    [1,3],[3,5],[5,7],[10,12],[12,14],[14,16],
  ]
  return (
    <svg
      width="1200"
      height="200"
      viewBox="0 0 1200 200"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="absolute inset-0 h-full w-full select-none"
    >
      {edges.map(([a, b]) => (
        <line
          key={`${a}-${b}`}
          x1={nodes[a].cx} y1={nodes[a].cy}
          x2={nodes[b].cx} y2={nodes[b].cy}
          stroke="#00d4ff" strokeWidth="0.6" opacity="0.03"
        />
      ))}
      {nodes.map((n) => (
        <circle key={`${n.cx}-${n.cy}`} cx={n.cx} cy={n.cy} r="2.5" fill="#00d4ff" opacity="0.04" />
      ))}
    </svg>
  )
}

export default function Footer() {
  const [arrowHovered, setArrowHovered] = useState(false)
  const scrollToTop = () => globalThis.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="relative overflow-hidden bg-[var(--background)] py-12 px-6 text-center">
      <NetworkGraphBg />

      <div className="relative z-10">
        {/* Logo */}
        <p className="font-display font-bold text-[#00d4ff] text-2xl tracking-tight">AA</p>

        {/* Tagline */}
        <p className="mt-2 font-body text-sm text-[var(--text-muted)] leading-relaxed">
          Crafting seamless web experiences, one component at a time.
        </p>

        {/* Social icons */}
        <div className="mt-5 flex items-center justify-center gap-5">
          {SOCIALS.map(({ Icon, label, href }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              data-cursor-hover
              className="rounded text-[var(--text-muted)] transition-colors duration-200 hover:text-[#00d4ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00d4ff]/70"
              whileHover={{ scale: 1.2 }}
              transition={{ type: 'spring', stiffness: 300, damping: 15 }}
            >
              <Icon size={18} />
            </motion.a>
          ))}
        </div>

        {/* Divider */}
        <div className="mt-8 border-t border-[var(--border-subtle)]" />

        {/* Bottom row */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 font-body text-sm text-[var(--text-muted)]">
          <span>© 2025 Azeez Adediran. All rights reserved.</span>
          <button
            type="button"
            data-cursor-hover
            onClick={scrollToTop}
            onMouseEnter={() => setArrowHovered(true)}
            onMouseLeave={() => setArrowHovered(false)}
            className="inline-flex items-center gap-1 rounded transition-colors duration-200 hover:text-[#00d4ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00d4ff]/70"
          >
            Back to top{' '}
            <motion.span
              className="inline-block"
              animate={arrowHovered ? { y: [0, -5, 0] } : { y: 0 }}
              transition={{
                duration: 0.55,
                ease: 'easeInOut',
                repeat: arrowHovered ? Infinity : 0,
              }}
            >
              ↑
            </motion.span>
          </button>
        </div>
      </div>
    </footer>
  )
}
