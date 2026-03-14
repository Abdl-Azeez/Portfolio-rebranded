import { useState, useRef, useCallback, memo } from 'react'
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from 'framer-motion'
import { GithubIcon, ExternalLink } from 'lucide-react'
import SectionWrapper from './SectionWrapper'
import ParallaxLayer from './ParallaxLayer'
import { projects } from '@/data/projects'
import type { Project } from '@/types'
import { useInView } from 'react-intersection-observer'

// ─── Filter config ────────────────────────────────────────────────────────────
const FILTERS = ['All', 'React', 'Python', 'Other'] as const
type Filter = (typeof FILTERS)[number]

function matchesFilter(project: Project, filter: Filter): boolean {
  if (filter === 'All') return true
  if (filter === 'React') return project.techStack.some((t) => t.toLowerCase().includes('react'))
  if (filter === 'Python') return project.techStack.some((t) => t.toLowerCase().includes('python'))
  // "Other" = not React and not Python
  return (
    !project.techStack.some((t) => t.toLowerCase().includes('react')) &&
    !project.techStack.some((t) => t.toLowerCase().includes('python'))
  )
}

// ─── Orbit illustration ───────────────────────────────────────────────────────
const OrbitIllustration = memo(function OrbitIllustration() {
  return (
    <svg width="400" height="400" viewBox="0 0 400 400" fill="none" aria-hidden="true" className="select-none">
      {/* Central sphere */}
      <circle cx="200" cy="200" r="36" stroke="#00d4ff" strokeWidth="1.5" opacity="0.09" />
      <circle cx="200" cy="200" r="22" stroke="#00d4ff" strokeWidth="1"   opacity="0.06" />
      <circle cx="200" cy="200" r="8"  fill="#00d4ff"                     opacity="0.08" />
      {/* Orbital rings */}
      <ellipse cx="200" cy="200" rx="90"  ry="30"  stroke="#00d4ff" strokeWidth="1" opacity="0.07" transform="rotate(-20 200 200)" />
      <ellipse cx="200" cy="200" rx="130" ry="45"  stroke="#00d4ff" strokeWidth="1" opacity="0.06" transform="rotate(30 200 200)" />
      <ellipse cx="200" cy="200" rx="170" ry="60"  stroke="#00d4ff" strokeWidth="0.8" opacity="0.05" transform="rotate(-50 200 200)" />
      {/* Orbit dots */}
      <circle cx="290" cy="200" r="5" fill="#00d4ff" opacity="0.09" />
      <circle cx="115" cy="175" r="4" fill="#00d4ff" opacity="0.08" />
      <circle cx="240" cy="152" r="3" fill="#00d4ff" opacity="0.07" />
      <circle cx="168" cy="250" r="3.5" fill="#00d4ff" opacity="0.07" />
      {/* Outer dashed ring */}
      <circle cx="200" cy="200" r="185" stroke="#00d4ff" strokeWidth="0.6" opacity="0.03" strokeDasharray="6 8" />
      {/* Connector lines */}
      <line x1="200" y1="14"  x2="200" y2="386" stroke="#00d4ff" strokeWidth="0.5" opacity="0.03" />
      <line x1="14"  y1="200" x2="386" y2="200" stroke="#00d4ff" strokeWidth="0.5" opacity="0.03" />
      <line x1="55"  y1="55"  x2="345" y2="345" stroke="#00d4ff" strokeWidth="0.5" opacity="0.025" />
      <line x1="345" y1="55"  x2="55"  y2="345" stroke="#00d4ff" strokeWidth="0.5" opacity="0.025" />
    </svg>
  )
})

// ─── Placeholder card image ───────────────────────────────────────────────────
function CardPlaceholder({ title }: Readonly<{ title: string }>) {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[var(--surface)] to-[var(--muted)]">
      {/* Faint title watermark */}
      <span
        className="pointer-events-none select-none whitespace-nowrap font-display font-black leading-none text-white/[0.04]"
        style={{ fontSize: 60 }}
        aria-hidden="true"
      >
        {title}
      </span>
      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(0,212,255,0.12) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />
    </div>
  );
}

// ─── 3-D tilt card ────────────────────────────────────────────────────────────
function ProjectCard({ project, index }: Readonly<{ project: Project; index: number }>) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateX = useSpring(useTransform(rawY, [-1, 1], [8, -8]), {
    stiffness: 300,
    damping: 25,
  });
  const rotateY = useSpring(useTransform(rawX, [-1, 1], [-8, 8]), {
    stiffness: 300,
    damping: 25,
  });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const card = cardRef.current;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      rawX.set(((e.clientX - rect.left) / rect.width - 0.5) * 2);
      rawY.set(((e.clientY - rect.top) / rect.height - 0.5) * 2);
    },
    [rawX, rawY],
  );

  const handleMouseLeave = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      rawX.set(0);
      rawY.set(0);
      setIsHovered(false);
      (e.currentTarget as HTMLElement).style.boxShadow = "none";
    },
    [rawX, rawY],
  );

  return (
    <motion.div
      key={project.id}
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20, scale: 0.96 }}
      transition={{
        duration: 0.45,
        delay: index * 0.07,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{ perspective: 800 }}
    >
      <motion.div
        ref={cardRef}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
          cursor: project.githubUrl ? "pointer" : "default",
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileHover={{ y: -4 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        data-cursor-hover
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] transition-[border-color,box-shadow] duration-300 hover:border-[#00d4ff]/30"
        onMouseEnter={(e) => {
          setIsHovered(true);
          (e.currentTarget as HTMLElement).style.boxShadow =
            "0 20px 60px rgba(0,212,255,0.06)";
        }}
        onClick={() => {
          if (project.githubUrl)
            window.open(project.githubUrl, "_blank", "noopener,noreferrer");
        }}
      >
        {/* ── Image area — 200px ── */}
        <div className="h-[200px] shrink-0 overflow-hidden">
          {project.imageUrl ? (
            <img
              src={project.imageUrl}
              alt={project.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <CardPlaceholder title={project.title} />
          )}
        </div>

        {/* ── Card body ── */}
        <div className="flex flex-1 flex-col p-5">
          {/* Year + fork badges */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="rounded bg-[#00d4ff]/10 px-2 py-0.5 font-body text-xs text-[#00d4ff]">
              {project.year}
            </span>
            {project.forked && (
              <span className="rounded bg-[var(--chip-bg)] px-2 py-0.5 font-body text-xs text-[var(--text-muted)]">
                Fork
              </span>
            )}
          </div>

          {/* Title */}
          <h3 className="mt-2 font-body text-lg font-semibold leading-snug text-[var(--text-primary)]">
            {project.title}
          </h3>

          {/* Description */}
          <p className="mt-1 line-clamp-2 font-body text-sm leading-relaxed text-[var(--text-muted)]">
            {project.description}
          </p>

          {/* Tech stack tags */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <motion.span
                key={tech}
                animate={isHovered ? { x: 2 } : { x: 0 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className="rounded bg-[var(--chip-bg)] px-2 py-0.5 font-body text-xs text-[var(--text-muted)]"
              >
                {tech}
              </motion.span>
            ))}
          </div>

          {/* ── Card footer ── */}
          <div className="mt-auto flex items-center justify-between pt-4">
            <span className="font-body text-xs text-[var(--text-muted)]">
              View Project
            </span>
            <div className="flex items-center gap-1">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub repository"
                  data-cursor-hover
                  onClick={(e) => e.stopPropagation()}
                  className="rounded-lg p-2 text-[var(--text-muted)] transition-colors duration-150 hover:bg-[var(--chip-bg)] hover:text-[#00d4ff]"
                >
                  <GithubIcon size={16} />
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Live demo"
                  data-cursor-hover
                  onClick={(e) => e.stopPropagation()}
                  className="rounded-lg p-2 text-[var(--text-muted)] transition-colors duration-150 hover:bg-[var(--chip-bg)] hover:text-[#00d4ff]"
                >
                  <ExternalLink size={16} />
                </a>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────
const PROJECTS_PER_PAGE = 6;

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<Filter>("All");
  const [currentPage, setCurrentPage] = useState(0);
  const { ref, inView } = useInView({ threshold: 0.08, triggerOnce: true });

  function handleFilterChange(f: Filter) {
    setActiveFilter(f);
    setCurrentPage(0);
  }

  const filtered = projects.filter(
    (p) => !p.forked && matchesFilter(p, activeFilter),
  );
  const totalPages = Math.ceil(filtered.length / PROJECTS_PER_PAGE);
  const paginatedProjects = filtered.slice(
    currentPage * PROJECTS_PER_PAGE,
    (currentPage + 1) * PROJECTS_PER_PAGE,
  );

  return (
    <SectionWrapper
      id="projects"
      className="relative overflow-hidden py-28 px-6 md:px-12"
    >
      {/* ── Orbit illustration — top right ──────────────────────── */}
      <div className="pointer-events-none absolute -top-10 -right-16 z-0">
        <ParallaxLayer speed={0.2}>
          <OrbitIllustration />
        </ParallaxLayer>
      </div>

      <div ref={ref} className="relative z-10 mx-auto max-w-7xl">
        {/* Section label */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
          className="mb-3 font-body text-sm font-semibold uppercase tracking-[0.2em] text-[#00d4ff]"
        >
          — Selected Work
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="font-display text-4xl font-black text-[var(--text-primary)] md:text-5xl"
        >
          Things I've Built
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.16 }}
          className="mt-3 mb-10 font-body text-base text-[var(--text-muted)]"
        >
          A selection of projects — from data tools to interactive apps.
        </motion.p>

        {/* ── Filter tabs ──────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45, delay: 0.22 }}
          className="mb-10 flex flex-wrap gap-2"
        >
          {FILTERS.map((filter) => {
            const isActive = filter === activeFilter;
            return (
              <button
                key={filter}
                onClick={() => handleFilterChange(filter)}
                aria-label={`Filter by ${filter}`}
                data-cursor-hover
                className="relative rounded-full px-5 py-2 font-body text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00d4ff]/70"
              >
                {isActive && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 rounded-full bg-[#00d4ff]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span
                  className={`relative z-10 ${isActive ? "text-[#0a0a0f]" : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"}`}
                >
                  {filter}
                </span>
              </button>
            );
          })}
        </motion.div>

        {/* ── Project grid ─────────────────────────────────────── */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {paginatedProjects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* ── Pagination ───────────────────────────────────────── */}
        {totalPages > 1 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="mt-12 flex items-center justify-center gap-2"
          >
            {/* Prev */}
            <button
              onClick={() => setCurrentPage((p) => p - 1)}
              disabled={currentPage === 0}
              aria-label="Previous page"
              data-cursor-hover
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-mid)] font-body text-sm text-[var(--text-muted)] transition-colors duration-200 hover:border-[#00d4ff]/40 hover:text-[#00d4ff] disabled:cursor-not-allowed disabled:opacity-30"
            >
              ←
            </button>

            {/* Page numbers */}
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i)}
                aria-label={`Page ${i + 1}`}
                aria-current={currentPage === i ? "page" : undefined}
                data-cursor-hover
                className={`relative h-9 w-9 rounded-full border font-body text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00d4ff]/70 ${
                  currentPage === i
                    ? "border-[#00d4ff] bg-[#00d4ff]/10 text-[#00d4ff]"
                    : "border-white/10 text-[var(--text-muted)] hover:border-[#00d4ff]/40 hover:text-[#00d4ff]"
                }`}
              >
                {i + 1}
              </button>
            ))}

            {/* Next */}
            <button
              onClick={() => setCurrentPage((p) => p + 1)}
              disabled={currentPage === totalPages - 1}
              aria-label="Next page"
              data-cursor-hover
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-mid)] font-body text-sm text-[var(--text-muted)] transition-colors duration-200 hover:border-[#00d4ff]/40 hover:text-[#00d4ff] disabled:cursor-not-allowed disabled:opacity-30"
            >
              →
            </button>
          </motion.div>
        )}
      </div>
    </SectionWrapper>
  );
}

