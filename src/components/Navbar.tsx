import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

// ─── Section anchors ─────────────────────────────────────────────────────────
const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
] as const;

// ─── Mobile menu stagger child variants ──────────────────────────────────────
const mobileItem: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.07, duration: 0.35, ease: [0.16, 1, 0.3, 1] as const },
  }),
  exit: { opacity: 0, x: 40, transition: { duration: 0.2 } },
};

// ─── Scroll progress bar ──────────────────────────────────────────────────────
function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-[#00d4ff]"
      style={{ scaleX: scrollYProgress }}
    />
  );
}

// ─── Animated nav link with draw-underline on hover ──────────────────────────
function NavLink({
  href,
  label,
  active,
}: Readonly<{
  href: string;
  label: string;
  active: boolean;
}>) {
  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      const target = document.querySelector(href);
      target?.scrollIntoView({ behavior: "smooth" });
    },
    [href],
  );

  return (
    <a
      href={href}
      onClick={handleClick}
      data-cursor-hover
      className={`relative py-1 text-sm font-medium transition-colors duration-200 group rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00d4ff]/70 ${
        active
          ? "text-[#00d4ff]"
          : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
      }`}
    >
      {label}
      {/* underline: draws left-to-right on hover */}
      <span className="absolute bottom-0 left-0 h-px w-0 bg-[#00d4ff] transition-all duration-300 group-hover:w-full" />
    </a>
  );
}

// ─── Main Navbar export ───────────────────────────────────────────────────────
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [logoHovered, setLogoHovered] = useState(false);
  const { scrollY } = useScroll();
  const { theme, toggleTheme } = useTheme();

  // Swap background on scroll past 80px
  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 80);
  });

  // Active section tracking via getBoundingClientRect (viewport-relative, works
  // regardless of CSS positioning context on ancestor elements).
  // The last section whose top edge has scrolled above 45% of the viewport wins.
  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.slice(1));

    function update() {
      const threshold = window.innerHeight * 0.45;
      let current = "";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= threshold) current = id;
      }
      setActiveSection(current);
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const hireMeClick = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  }, []);

  return (
    <>
      <ScrollProgressBar />

      {/* ── Navbar bar ─────────────────────────────────────────────── */}
      <motion.nav
        className="fixed left-0 right-0 z-40 flex items-center justify-between px-6 md:px-12"
        animate={{
          top: 0,
          backdropFilter: scrolled ? "blur(12px)" : "blur(0px)",
          backgroundColor: (() => {
            if (!scrolled) return 'transparent'
            return theme === 'dark' ? 'rgba(10,10,15,0.85)' : 'rgba(240,244,255,0.92)'
          })(),
          borderBottomWidth: scrolled ? 1 : 0,
          borderBottomColor:
            theme === "dark" ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.08)",
          height: scrolled ? 60 : 72,
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        {/* Logo */}
        <button
          type="button"
          aria-label="Scroll to top"
          onClick={() => { globalThis.scrollTo({ top: 0, behavior: "smooth" }) }}
          onMouseEnter={() => setLogoHovered(true)}
          onMouseLeave={() => setLogoHovered(false)}
          data-cursor-hover
          className="font-display text-2xl font-bold text-[#00d4ff] select-none rounded border-0 bg-transparent p-0 cursor-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00d4ff]/70"
          style={{ textShadow: "0 0 18px rgba(0,212,255,0.45)" }}
        >
          {([
            { letter: 'A', id: 'logo-a1' },
            { letter: 'A', id: 'logo-a2' },
          ] as const).map(({ letter, id }, i) => (
            <motion.span
              key={id}
              className="inline-block"
              animate={logoHovered ? { y: [0, -6, 0] } : { y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.1, ease: "easeInOut" }}
            >
              {letter}
            </motion.span>
          ))}
        </button>

        {/* ── Desktop links ──────────────────────────────────────── */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(({ label, href }) => (
            <NavLink
              key={href}
              href={href}
              label={label}
              active={activeSection === href.slice(1)}
            />
          ))}

          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            data-cursor-hover
            className="rounded-lg p-2 text-[var(--text-muted)] transition-colors duration-200 hover:bg-[var(--chip-bg)] hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00d4ff]/70"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Hire Me CTA */}
          <a
            href="#contact"
            onClick={hireMeClick}
            data-cursor-hover
            className="ml-2 rounded-full border border-[#00d4ff] px-5 py-2 text-sm font-medium text-[#00d4ff] transition-all duration-300 hover:bg-[#00d4ff] hover:text-[var(--background)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00d4ff]/70 focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--background)]"
            style={{
              transition: "background 0.25s, color 0.25s, box-shadow 0.25s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow =
                "0 0 20px rgba(0,212,255,0.25)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow = "none";
            }}
          >
            Hire Me
          </a>
        </div>

        {/* ── Hamburger (mobile) ─────────────────────────────────── */}
        <button
          className="flex md:hidden flex-col justify-center items-center gap-[5px] w-9 h-9 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00d4ff]/70"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          data-cursor-hover
        >
          <motion.span
            className="block h-[2px] w-6 rounded-full bg-[var(--text-primary)] origin-center"
            animate={menuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.25 }}
          />
          <motion.span
            className="block h-[2px] w-6 rounded-full bg-[var(--text-primary)]"
            animate={
              menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }
            }
            transition={{ duration: 0.2 }}
          />
          <motion.span
            className="block h-[2px] w-6 rounded-full bg-[var(--text-primary)] origin-center"
            animate={menuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.25 }}
          />
        </button>
      </motion.nav>

      {/* ── Mobile full-screen menu ───────────────────────────────── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            className="fixed inset-0 z-30 flex flex-col items-center justify-center backdrop-blur-xl md:hidden bg-[var(--bg-overlay)]"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <nav className="flex flex-col items-center gap-8">
              {NAV_LINKS.map(({ label, href }, i) => (
                <motion.a
                  key={href}
                  href={href}
                  custom={i}
                  variants={mobileItem}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .querySelector(href)
                      ?.scrollIntoView({ behavior: "smooth" });
                    setMenuOpen(false);
                  }}
                  className={`font-display text-4xl font-bold transition-colors duration-200 ${
                    activeSection === href.slice(1)
                      ? "text-[#00d4ff]"
                      : "text-[var(--text-primary)]"
                  }`}
                  data-cursor-hover
                >
                  {label}
                </motion.a>
              ))}

              <motion.a
                key="hire-me"
                href="#contact"
                custom={NAV_LINKS.length}
                variants={mobileItem}
                initial="hidden"
                animate="visible"
                exit="exit"
                onClick={hireMeClick}
                className="mt-4 rounded-full border border-[#00d4ff] px-8 py-3 font-display text-xl font-bold text-[#00d4ff]"
                data-cursor-hover
              >
                Hire Me
              </motion.a>
              {/* Mobile theme toggle */}
              <motion.button
                key="theme-toggle"
                custom={NAV_LINKS.length + 1}
                variants={mobileItem}
                initial="hidden"
                animate="visible"
                exit="exit"
                onClick={toggleTheme}
                aria-label={
                  theme === "dark"
                    ? "Switch to light mode"
                    : "Switch to dark mode"
                }
                data-cursor-hover
                className="mt-2 flex items-center gap-2 font-body text-sm text-[var(--text-muted)] hover:text-[#00d4ff] transition-colors"
              >
                {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                {theme === "dark" ? "Light Mode" : "Dark Mode"}
              </motion.button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

