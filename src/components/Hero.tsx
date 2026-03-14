import { useCallback, memo } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { GithubIcon, LinkedinIcon, Mail, ChevronDown } from 'lucide-react'
import ParallaxLayer from './ParallaxLayer'

// ─── Shared animation variants ──────────────────────────────────────────────
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] as const, delay },
});

const fadeIn = (delay = 0) => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.55, ease: "easeOut" as const, delay },
});

// ─── Floating loop animation ─────────────────────────────────────────────────
const floatAnim = (duration = 3, delay = 0) => ({
  animate: { y: [0, -10, 0] },
  transition: { duration, delay, ease: "easeInOut" as const, repeat: Infinity },
});

// ─── Right-column illustration ───────────────────────────────────────────────
const HeroIllustration = memo(function HeroIllustration() {
  return (
    <div className="relative w-full h-full min-h-[400px] flex items-center justify-center">
      {/* Layer 1 — data-flow / radial grid background */}
      <ParallaxLayer
        speed={0.08}
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
      >
        <motion.div {...floatAnim(6, 0)}>
          <svg
            width="480"
            height="480"
            viewBox="0 0 480 480"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="hero-core" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.10" />
                <stop offset="100%" stopColor="#00d4ff" stopOpacity="0" />
              </radialGradient>
            </defs>
            {/* Multi-ring system */}
            <circle
              cx="240"
              cy="240"
              r="220"
              stroke="#00d4ff"
              strokeWidth="1"
              strokeDasharray="10 8"
              opacity="0.12"
            />
            <circle
              cx="240"
              cy="240"
              r="185"
              stroke="#00d4ff"
              strokeWidth="0.6"
              strokeDasharray="4 12"
              opacity="0.08"
            />
            <circle
              cx="240"
              cy="240"
              r="148"
              stroke="#4da6ff"
              strokeWidth="0.8"
              opacity="0.07"
            />
            <circle
              cx="240"
              cy="240"
              r="108"
              stroke="#00d4ff"
              strokeWidth="0.6"
              strokeDasharray="6 8"
              opacity="0.09"
            />
            <circle
              cx="240"
              cy="240"
              r="68"
              stroke="#00d4ff"
              strokeWidth="1"
              opacity="0.10"
            />
            {/* Glow blob */}
            <ellipse
              cx="240"
              cy="240"
              rx="180"
              ry="180"
              fill="url(#hero-core)"
            />
            {/* Radial spokes — 24 lines */}
            {Array.from({ length: 24 }, (_, i) => {
              const a = (i / 24) * Math.PI * 2;
              return (
                <line
                  key={i}
                  x1={240 + 68 * Math.cos(a)}
                  y1={240 + 68 * Math.sin(a)}
                  x2={240 + 220 * Math.cos(a)}
                  y2={240 + 220 * Math.sin(a)}
                  stroke="#00d4ff"
                  strokeWidth="0.5"
                  opacity={i % 6 === 0 ? 0.12 : 0.04}
                />
              );
            })}
            {/* Orbital dots at ring intersections */}
            {[0, 60, 120, 180, 240, 300].map((deg) => {
              const r = deg % 120 === 0 ? 148 : 185;
              const a = (deg / 180) * Math.PI;
              return (
                <circle
                  key={deg}
                  cx={240 + r * Math.cos(a)}
                  cy={240 + r * Math.sin(a)}
                  r="3.5"
                  fill="#00d4ff"
                  opacity="0.25"
                />
              );
            })}
            {/* Small accent dots on inner ring */}
            {[30, 90, 150, 210, 270, 330].map((deg) => {
              const a = (deg / 180) * Math.PI;
              return (
                <circle
                  key={deg}
                  cx={240 + 108 * Math.cos(a)}
                  cy={240 + 108 * Math.sin(a)}
                  r="2"
                  fill="#4da6ff"
                  opacity="0.2"
                />
              );
            })}
            {/* Center node */}
            <circle cx="240" cy="240" r="8" fill="#00d4ff" opacity="0.18" />
            <circle cx="240" cy="240" r="3" fill="#00d4ff" opacity="0.5" />
          </svg>
        </motion.div>
      </ParallaxLayer>

      {/* Layer 2 — floating code tokens + data-pipe glyphs */}
      <ParallaxLayer
        speed={0.18}
        className="absolute inset-0 pointer-events-none"
      >
        {/* Hex address block top-left */}
        <motion.div
          className="absolute top-[12%] left-[6%] font-display font-black text-[44px] leading-none select-none"
          style={{
            color: "#00d4ff",
            textShadow: "0 0 28px rgba(0,212,255,0.55)",
            opacity: 0.65,
          }}
          {...floatAnim(3.2, 0.3)}
        >
          {"{"}
        </motion.div>
        <motion.div
          className="absolute top-[12%] left-[18%] font-display font-black text-[44px] leading-none select-none"
          style={{
            color: "#00d4ff",
            textShadow: "0 0 28px rgba(0,212,255,0.55)",
            opacity: 0.65,
          }}
          {...floatAnim(3.2, 0.55)}
        >
          {"}"}
        </motion.div>
        {/* Angle-brackets right */}
        <motion.div
          className="absolute bottom-[20%] right-[12%] font-display font-black text-[42px] leading-none select-none"
          style={{
            color: "#4da6ff",
            textShadow: "0 0 22px rgba(77,166,255,0.5)",
            opacity: 0.6,
          }}
          {...floatAnim(3.8, 0.5)}
        >
          {"<"}
        </motion.div>
        <motion.div
          className="absolute bottom-[20%] right-[4%] font-display font-black text-[42px] leading-none select-none"
          style={{
            color: "#4da6ff",
            textShadow: "0 0 22px rgba(77,166,255,0.5)",
            opacity: 0.6,
          }}
          {...floatAnim(3.8, 0.75)}
        >
          {">"}
        </motion.div>
        {/* Arrow glyph */}
        <motion.div
          className="absolute top-[28%] right-[9%] font-display font-bold text-[26px] leading-none select-none tracking-tight"
          style={{ color: "#00d4ff", opacity: 0.4 }}
          {...floatAnim(2.9, 1.1)}
        >
          {"⇒"}
        </motion.div>
        {/* Hex value micro-label */}
        <motion.div
          className="absolute top-[58%] left-[4%] font-display font-bold text-[13px] leading-none select-none tracking-widest"
          style={{ color: "#00d4ff", opacity: 0.28 }}
          {...floatAnim(4.4, 0.8)}
        >
          {"0x1A2F"}
        </motion.div>
        {/* Binary ticker micro-label */}
        <motion.div
          className="absolute bottom-[36%] right-[6%] font-display text-[11px] leading-none select-none tracking-widest"
          style={{ color: "#4da6ff", opacity: 0.22 }}
          {...floatAnim(5, 1.4)}
        >
          {"01001101"}
        </motion.div>
        {/* Floating SVG — small circuit node cluster */}
        <motion.div
          className="absolute top-[42%] left-[2%]"
          {...floatAnim(4.2, 0.5)}
        >
          <svg
            width="64"
            height="64"
            viewBox="0 0 64 64"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="32"
              cy="32"
              r="5"
              stroke="#00d4ff"
              strokeWidth="1"
              opacity="0.3"
            />
            <circle cx="32" cy="32" r="2" fill="#00d4ff" opacity="0.4" />
            <line
              x1="32"
              y1="27"
              x2="32"
              y2="10"
              stroke="#00d4ff"
              strokeWidth="0.8"
              opacity="0.15"
            />
            <line
              x1="37"
              y1="32"
              x2="54"
              y2="32"
              stroke="#00d4ff"
              strokeWidth="0.8"
              opacity="0.15"
            />
            <line
              x1="32"
              y1="37"
              x2="32"
              y2="54"
              stroke="#00d4ff"
              strokeWidth="0.8"
              opacity="0.12"
            />
            <line
              x1="27"
              y1="32"
              x2="10"
              y2="32"
              stroke="#00d4ff"
              strokeWidth="0.8"
              opacity="0.12"
            />
            <circle cx="32" cy="10" r="2" fill="#00d4ff" opacity="0.2" />
            <circle cx="54" cy="32" r="2" fill="#00d4ff" opacity="0.2" />
          </svg>
        </motion.div>
      </ParallaxLayer>

      {/* Layer 3 — particles, orbit dots, React/TS cards */}
      <ParallaxLayer
        speed={0.28}
        className="absolute inset-0 pointer-events-none"
      >
        {/* Glowing dot particles */}
        {[
          { top: "9%", left: "52%", size: 6, delay: 0 },
          { top: "37%", left: "80%", size: 4, delay: 0.4 },
          { top: "67%", left: "24%", size: 5, delay: 0.8 },
          { top: "81%", left: "62%", size: 3, delay: 0.2 },
          { top: "50%", left: "91%", size: 4, delay: 1 },
          { top: "23%", left: "34%", size: 3, delay: 0.6 },
          { top: "74%", left: "88%", size: 3, delay: 1.3 },
          { top: "16%", left: "68%", size: 2, delay: 0.9 },
        ].map((p, i) => (
          <motion.div
            key={`${p.top}-${p.left}`}
            className="absolute rounded-full"
            style={{
              top: p.top,
              left: p.left,
              width: p.size,
              height: p.size,
              background: "#00d4ff",
              opacity: 0.4,
              boxShadow: `0 0 ${p.size * 3}px rgba(0,212,255,0.7)`,
            }}
            {...floatAnim(3 + i * 0.28, p.delay)}
          />
        ))}
        {/* Tiny cross-hair at grid nodes */}
        {[
          { top: "30%", left: "72%" },
          { top: "62%", left: "45%" },
          { top: "18%", left: "82%" },
        ].map((pos, i) => (
          <motion.div
            key={`${pos.top}-${pos.left}`}
            className="absolute"
            style={{ top: pos.top, left: pos.left }}
            {...floatAnim(4.5, i * 0.5)}
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              aria-hidden="true"
            >
              <line
                x1="6"
                y1="0"
                x2="6"
                y2="12"
                stroke="#00d4ff"
                strokeWidth="0.8"
                opacity="0.35"
              />
              <line
                x1="0"
                y1="6"
                x2="12"
                y2="6"
                stroke="#00d4ff"
                strokeWidth="0.8"
                opacity="0.35"
              />
              <circle cx="6" cy="6" r="1.5" fill="#00d4ff" opacity="0.45" />
            </svg>
          </motion.div>
        ))}

        {/* React.js mini card */}
        <motion.div
          className="absolute bottom-[14%] left-[12%] flex items-center gap-2 rounded-xl border border-[#00d4ff]/20 bg-[var(--surface-glass)] px-4 py-2.5 backdrop-blur-sm"
          style={{ boxShadow: "0 0 24px rgba(0,212,255,0.08)" }}
          {...floatAnim(3.5, 0.7)}
        >
          {/* React atom SVG icon */}
          <svg
            width="18"
            height="18"
            viewBox="0 0 40 40"
            fill="none"
            aria-hidden="true"
          >
            <ellipse
              cx="20"
              cy="20"
              rx="18"
              ry="7"
              stroke="#00d4ff"
              strokeWidth="2"
              transform="rotate(0 20 20)"
              opacity="0.9"
            />
            <ellipse
              cx="20"
              cy="20"
              rx="18"
              ry="7"
              stroke="#00d4ff"
              strokeWidth="2"
              transform="rotate(60 20 20)"
              opacity="0.9"
            />
            <ellipse
              cx="20"
              cy="20"
              rx="18"
              ry="7"
              stroke="#00d4ff"
              strokeWidth="2"
              transform="rotate(120 20 20)"
              opacity="0.9"
            />
            <circle cx="20" cy="20" r="3" fill="#00d4ff" />
          </svg>
          <span className="font-body text-xs font-medium text-[#00d4ff]">
            React.js
          </span>
        </motion.div>

        {/* TS badge */}
        <motion.div
          className="absolute top-[18%] right-[18%] flex items-center gap-1.5 rounded-lg border border-[#4da6ff]/20 bg-[var(--surface-glass)] px-3 py-1.5 backdrop-blur-sm"
          {...floatAnim(4, 0.3)}
        >
          <span className="font-display text-xs font-black text-[#4da6ff]">
            TS
          </span>
          <span className="font-body text-xs text-[var(--text-muted)]">
            TypeScript
          </span>
        </motion.div>
      </ParallaxLayer>
    </div>
  );
});

// ─── Scroll indicator ─────────────────────────────────────────────────────
function ScrollIndicator() {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 100], [1, 0]);

  return (
    <motion.div
      style={{ opacity }}
      className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 pointer-events-none"
    >
      <span className="font-body text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
        scroll
      </span>
      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
      >
        <ChevronDown size={18} className="text-[var(--text-muted)]" />
      </motion.div>
    </motion.div>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
export default function Hero() {
  const scrollToProjects = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* ── Background orbs ─────────────────────────────────────── */}
      <div
        className="pointer-events-none absolute -top-20 -left-40 z-0 rounded-full opacity-[0.05]"
        style={{
          width: 600,
          height: 600,
          background: "radial-gradient(circle, #00d4ff 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-20 -right-40 z-0 rounded-full opacity-[0.05]"
        style={{
          width: 500,
          height: 500,
          background: "radial-gradient(circle, #0044ff 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      {/* ── Dot-grid background ─────────────────────────────────── */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.18) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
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
                style={{ animation: "pulse-dot 2s ease-in-out infinite" }}
              ></span>
              Available for new opportunities
            </span>
          </motion.div>

          {/* 2. Name headline */}
          <h1
            className="mb-4 font-display font-black leading-[1.05] tracking-tight"
            style={{ fontSize: "clamp(56px, 8vw, 96px)" }}
          >
            <motion.span
              className="block text-[var(--text-primary)]"
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                ease: [0.16, 1, 0.3, 1],
                delay: 0.3,
              }}
            >
              Azeez
            </motion.span>
            <motion.span
              className="block bg-gradient-to-r from-[#00d4ff] to-[#0070ff] bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                ease: [0.16, 1, 0.3, 1],
                delay: 0.45,
              }}
            >
              Adediran
            </motion.span>
          </h1>

          {/* 3. Role text */}
          <motion.p
            {...fadeIn(0.6)}
            className="font-body text-xl text-[var(--text-muted)]"
          >
            Frontend Developer &amp; React.js Specialist
          </motion.p>

          {/* 4. Short bio */}
          <motion.p
            {...fadeIn(0.7)}
            className="mt-2 font-body text-sm text-[var(--text-muted)]"
          >
            6 years building products at scale — currently at Etiqa Insurance
            &amp; Takaful, KL.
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
              className="inline-flex items-center rounded-full bg-[#00d4ff] px-7 py-3 font-body font-semibold text-[var(--background)] transition-all duration-200 hover:brightness-110 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00d4ff]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
            >
              View My Work
            </a>
            <a
              href="/cv-azeez-adediran.pdf"
              download
              data-cursor-hover
              className="inline-flex items-center rounded-full border border-[var(--border-mid)] px-7 py-3 font-body text-[var(--text-primary)] transition-all duration-200 hover:border-[#00d4ff]/60 hover:text-[#00d4ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00d4ff]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
            >
              Download CV
            </a>
          </motion.div>

          {/* 6. Social icons */}
          <motion.div {...fadeIn(1)} className="mt-6 flex items-center gap-4">
            {[
              {
                Icon: GithubIcon,
                label: "GitHub",
                href: "https://github.com/azeezadediran",
              },
              {
                Icon: LinkedinIcon,
                label: "LinkedIn",
                href: "https://linkedin.com/in/azeezadediran",
              },
              {
                Icon: Mail,
                label: "Email",
                href: "mailto:azeez.adediran@email.com",
              },
            ].map(({ Icon, label, href }) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={
                  href.startsWith("http") ? "noopener noreferrer" : undefined
                }
                aria-label={label}
                data-cursor-hover
                className="text-[var(--text-muted)] transition-colors duration-200 hover:text-[#00d4ff]"
                whileHover={{ scale: 1.2 }}
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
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
  );
}

