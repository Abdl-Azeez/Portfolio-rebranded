import { useCallback, memo } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Github, Linkedin, Mail, ChevronDown } from 'lucide-react'
import ParallaxLayer from './ParallaxLayer'

// ─── Shared animation variants ──────────────────────────────────────────────
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1], delay },
})

const fadeIn = (delay = 0) => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.55, ease: 'easeOut', delay },
})

// ─── Floating loop animation ─────────────────────────────────────────────────
const floatAnim = (duration = 3, delay = 0) => ({
  animate: { y: [0, -10, 0] },
  transition: { duration, delay, ease: 'easeInOut', repeat: Infinity },
})

// ─── Right-column illustration ───────────────────────────────────────────────
const HeroIllustration = memo(function HeroIllustration() {
  return (
    <div className="relative w-full h-full min-h-[400px] flex items-center justify-center">
      {/* Layer 1 — large background ring */}
      <ParallaxLayer speed={0.1} className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div {...floatAnim(5, 0)}>
          <svg width="420" height="420" viewBox="0 0 420 420" fill="none" aria-hidden="true">
            <circle cx="210" cy="210" r="200" stroke="#00d4ff" strokeWidth="1.5" strokeDasharray="8 6" opacity="0.18" />
            <circle cx="210" cy="210" r="160" stroke="#00d4ff" strokeWidth="0.8" opacity="0.10" />
            <circle cx="210" cy="210" r="80" fill="#00d4ff" opacity="0.04" />
          </svg>
        </motion.div>
      </ParallaxLayer>

      {/* Layer 2 — floating code symbols */}
      <ParallaxLayer speed={0.2} className="absolute inset-0 pointer-events-none">
        {/* { } top-left */}
        <motion.div
          className="absolute top-[15%] left-[8%] font-display font-black text-[56px] leading-none select-none"
          style={{ color: '#00d4ff', textShadow: '0 0 24px rgba(0,212,255,0.5)', opacity: 0.7 }}
          {...floatAnim(3.2, 0.3)}
        >
          {'{'}
        </motion.div>
        <motion.div
          className="absolute top-[15%] left-[20%] font-display font-black text-[56px] leading-none select-none"
          style={{ color: '#00d4ff', textShadow: '0 0 24px rgba(0,212,255,0.5)', opacity: 0.7 }}
          {...floatAnim(3.2, 0.6)}
        >
          {'}'}
        </motion.div>
        {/* < > bottom-right */}
        <motion.div
          className="absolute bottom-[22%] right-[14%] font-display font-black text-[48px] leading-none select-none"
          style={{ color: '#4da6ff', textShadow: '0 0 20px rgba(77,166,255,0.45)', opacity: 0.65 }}
          {...floatAnim(3.8, 0.5)}
        >
          {'<'}
        </motion.div>
        <motion.div
          className="absolute bottom-[22%] right-[4%] font-display font-black text-[48px] leading-none select-none"
          style={{ color: '#4da6ff', textShadow: '0 0 20px rgba(77,166,255,0.45)', opacity: 0.65 }}
          {...floatAnim(3.8, 0.8)}
        >
          {'>'}
        </motion.div>
        {/* () mid-left */}
        <motion.div
          className="absolute top-[52%] left-[5%] font-display font-black text-[36px] leading-none select-none"
          style={{ color: '#0070ff', textShadow: '0 0 18px rgba(0,112,255,0.4)', opacity: 0.5 }}
          {...floatAnim(4.1, 0.2)}
        >
          {'()'}
        </motion.div>
        {/* => arrow top-right */}
        <motion.div
          className="absolute top-[28%] right-[10%] font-display font-bold text-[28px] leading-none select-none tracking-tight"
          style={{ color: '#00d4ff', opacity: 0.45 }}
          {...floatAnim(2.9, 1.1)}
        >
          {'⇒'}
        </motion.div>
      </ParallaxLayer>

      {/* Layer 3 — particles + React card */}
      <ParallaxLayer speed={0.3} className="absolute inset-0 pointer-events-none">
        {/* Dot particles */}
        {[
          { top: '10%',  left: '50%', size: 6,  delay: 0   },
          { top: '38%',  left: '78%', size: 4,  delay: 0.4 },
          { top: '68%',  left: '25%', size: 5,  delay: 0.8 },
          { top: '82%',  left: '60%', size: 3,  delay: 0.2 },
          { top: '50%',  left: '90%', size: 4,  delay: 1.0 },
          { top: '22%',  left: '35%', size: 3,  delay: 0.6 },
        ].map((p, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-[#00d4ff]"
            style={{ top: p.top, left: p.left, width: p.size, height: p.size, opacity: 0.45 }}
            {...floatAnim(3 + i * 0.3, p.delay)}
          />
        ))}

        {/* React.js mini card */}
        <motion.div
          className="absolute bottom-[14%] left-[12%] flex items-center gap-2 rounded-xl border border-[#00d4ff]/20 bg-[#111118]/80 px-4 py-2.5 backdrop-blur-sm"
          style={{ boxShadow: '0 0 24px rgba(0,212,255,0.08)' }}
          {...floatAnim(3.5, 0.7)}
        >
          {/* React atom SVG icon */}
          <svg width="18" height="18" viewBox="0 0 40 40" fill="none" aria-hidden="true">
            <ellipse cx="20" cy="20" rx="18" ry="7" stroke="#00d4ff" strokeWidth="2" transform="rotate(0 20 20)"  opacity="0.9"/>
            <ellipse cx="20" cy="20" rx="18" ry="7" stroke="#00d4ff" strokeWidth="2" transform="rotate(60 20 20)" opacity="0.9"/>
            <ellipse cx="20" cy="20" rx="18" ry="7" stroke="#00d4ff" strokeWidth="2" transform="rotate(120 20 20)" opacity="0.9"/>
            <circle cx="20" cy="20" r="3" fill="#00d4ff" />
          </svg>
          <span className="font-body text-xs font-medium text-[#00d4ff]">React.js</span>
        </motion.div>

        {/* TS badge */}
        <motion.div
          className="absolute top-[18%] right-[18%] flex items-center gap-1.5 rounded-lg border border-[#4da6ff]/20 bg-[#111118]/80 px-3 py-1.5 backdrop-blur-sm"
          {...floatAnim(4, 0.3)}
        >
          <span className="font-display text-xs font-black text-[#4da6ff]">TS</span>
          <span className="font-body text-xs text-[#8888aa]">TypeScript</span>
        </motion.div>
      </ParallaxLayer>
    </div>
  )
})

// ─── Scroll indicator ─────────────────────────────────────────────────────
function ScrollIndicator() {
  const { scrollY } = useScroll()
  const opacity = useTransform(scrollY, [0, 100], [1, 0])

  return (
    <motion.div
      style={{ opacity }}
      className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 pointer-events-none"
    >
      <span className="font-body text-[10px] uppercase tracking-[0.2em] text-[#8888aa]">scroll</span>
      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ChevronDown size={18} className="text-[#8888aa]" />
      </motion.div>
    </motion.div>
  )
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
export default function Hero() {
  const scrollToProjects = useCallback((e: React.MouseEvent) => {
    e.preventDefault()
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* ── Background orbs ─────────────────────────────────────── */}
      <div
        className="pointer-events-none absolute -top-20 -left-40 z-0 rounded-full opacity-[0.05]"
        style={{ width: 600, height: 600, background: 'radial-gradient(circle, #00d4ff 0%, transparent 70%)' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-20 -right-40 z-0 rounded-full opacity-[0.05]"
        style={{ width: 500, height: 500, background: 'radial-gradient(circle, #0044ff 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      {/* ── Dot-grid background ─────────────────────────────────── */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-30"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.18) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
        aria-hidden="true"
      />

      {/* ── Main grid ───────────────────────────────────────────── */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-12 py-28 md:py-0 grid grid-cols-1 md:grid-cols-[60fr_40fr] gap-12 md:gap-8 items-center min-h-screen">

        {/* ── LEFT COLUMN ─────────────────────────────────────────── */}
        <div className="flex flex-col justify-center">

          {/* 1. Availability badge */}
          <motion.div {...fadeUp(0.2)} className="mb-6 w-fit">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#00d4ff]/30 bg-[#00d4ff]/10 px-3 py-1 text-xs text-[#00d4ff]">
              <span
                className="inline-block h-2 w-2 rounded-full bg-green-400"
                style={{ animation: 'pulse-dot 2s ease-in-out infinite' }}
              />
              Available for new opportunities
            </span>
          </motion.div>

          {/* 2. Name headline */}
          <h1 className="mb-4 font-display font-black leading-[1.05] tracking-tight" style={{ fontSize: 'clamp(56px, 8vw, 96px)' }}>
            <motion.span
              className="block text-[#f0f0ff]"
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            >
              Azeez
            </motion.span>
            <motion.span
              className="block bg-gradient-to-r from-[#00d4ff] to-[#0070ff] bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.45 }}
            >
              Adediran
            </motion.span>
          </h1>

          {/* 3. Role text */}
          <motion.p
            {...fadeIn(0.6)}
            className="font-body text-xl text-[#8888aa]"
          >
            Frontend Developer &amp; React.js Specialist
          </motion.p>

          {/* 4. Short bio */}
          <motion.p
            {...fadeIn(0.7)}
            className="mt-2 font-body text-sm text-[#8888aa]"
          >
            6 years building products at scale — currently at Etiqa Insurance &amp; Takaful, KL.
          </motion.p>

          {/* 5. CTA buttons */}
          <motion.div
            {...fadeUp(0.8)}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              onClick={scrollToProjects}
              data-cursor-hover
              className="inline-flex items-center rounded-full bg-[#00d4ff] px-7 py-3 font-body font-semibold text-[#0a0a0f] transition-all duration-200 hover:brightness-110 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00d4ff]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0f]"
            >
              View My Work
            </a>
            <a
              href="/cv-azeez-adediran.pdf"
              download
              data-cursor-hover
              className="inline-flex items-center rounded-full border border-white/20 px-7 py-3 font-body text-white transition-all duration-200 hover:border-[#00d4ff]/60 hover:text-[#00d4ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00d4ff]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0f]"
            >
              Download CV
            </a>
          </motion.div>

          {/* 6. Social icons */}
          <motion.div {...fadeIn(1.0)} className="mt-6 flex items-center gap-4">
            {[
              { Icon: Github,   label: 'GitHub',   href: 'https://github.com/azeezadediran'              },
              { Icon: Linkedin, label: 'LinkedIn',  href: 'https://linkedin.com/in/azeezadediran'         },
              { Icon: Mail,     label: 'Email',     href: 'mailto:azeez.adediran@email.com'               },
            ].map(({ Icon, label, href }) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={label}
                data-cursor-hover
                className="text-[#8888aa] transition-colors duration-200 hover:text-[#00d4ff]"
                whileHover={{ scale: 1.2 }}
                transition={{ type: 'spring', stiffness: 300, damping: 15 }}
              >
                <Icon size={20} />
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* ── RIGHT COLUMN (illustration — hidden on mobile) ──────── */}
        <div className="hidden md:block relative h-[520px]">
          <HeroIllustration />
        </div>
      </div>

      {/* ── Scroll indicator ────────────────────────────────────── */}
      <ScrollIndicator />

      {/* ── Pulse keyframe for availability dot ─────────────────── */}
      <style>{`
        @keyframes pulse-dot {
          0%, 100% { opacity: 1; transform: scale(1);   }
          50%       { opacity: 0.4; transform: scale(1.3); }
        }
      `}</style>
    </section>
  )
}

