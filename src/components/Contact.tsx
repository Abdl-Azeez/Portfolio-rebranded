import { useState, useCallback, memo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, Phone, MapPin, GithubIcon, LinkedinIcon } from 'lucide-react'
import { useInView } from 'react-intersection-observer'
import SectionWrapper from './SectionWrapper'
import ParallaxLayer from './ParallaxLayer'

// ─── Types ────────────────────────────────────────────────────────────────────
type SendState = 'idle' | 'loading' | 'success' | 'error'

interface FormValues {
  name: string
  email: string
  message: string
}

// ─── Envelope illustration ────────────────────────────────────────────────────
const EnvelopeIllustration = memo(function EnvelopeIllustration() {
  return (
    <svg
      width="260"
      height="200"
      viewBox="0 0 260 200"
      fill="none"
      aria-hidden="true"
      className="select-none"
    >
      {/* Envelope body */}
      <rect x="14" y="50" width="232" height="136" rx="12" stroke="#00d4ff" strokeWidth="1.8" opacity="0.55" />
      {/* Envelope flap (open) */}
      <path d="M14 62 L130 128 L246 62" stroke="#00d4ff" strokeWidth="1.8" opacity="0.55" fill="none" strokeLinejoin="round" />
      {/* Bottom fold lines */}
      <line x1="14"  y1="186" x2="100" y2="128" stroke="#00d4ff" strokeWidth="1.2" opacity="0.3" />
      <line x1="246" y1="186" x2="160" y2="128" stroke="#00d4ff" strokeWidth="1.2" opacity="0.3" />
      {/* Stars / sparkles */}
      <circle cx="42"  cy="36" r="2.5" fill="#00d4ff" opacity="0.45" />
      <circle cx="218" cy="28" r="2"   fill="#00d4ff" opacity="0.35" />
      <circle cx="240" cy="50" r="1.5" fill="#00d4ff" opacity="0.3"  />
      <circle cx="20"  cy="52" r="1.5" fill="#00d4ff" opacity="0.3"  />
      {/* Small letter lines inside */}
      <line x1="86"  y1="152" x2="174" y2="152" stroke="#00d4ff" strokeWidth="1" opacity="0.2" />
      <line x1="86"  y1="162" x2="154" y2="162" stroke="#00d4ff" strokeWidth="1" opacity="0.15" />
      {/* Floating @ symbol */}
      <text x="112" y="108" fontSize="22" fontWeight="bold" fill="#00d4ff" fillOpacity="0.18" fontFamily="monospace">@</text>
    </svg>
  )
})

// ─── Spinner icon ─────────────────────────────────────────────────────────────
function Spinner() {
  return (
    <svg
      className="inline-block animate-spin"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
      <path d="M12 2 A10 10 0 0 1 22 12" strokeLinecap="round" />
    </svg>
  )
}

// ─── Confetti burst (fires on successful send) ───────────────────────────
const CONFETTI = Array.from({ length: 12 }, (_, i) => {
  const rads = ((i / 12) * 360 * Math.PI) / 180
  const dist = 38 + (i % 3) * 14
  const innerSize = i % 3 === 1 ? 4 : 5
  const size = i % 3 === 0 ? 6 : innerSize
  return {
    x: Math.cos(rads) * dist,
    y: Math.sin(rads) * dist,
    size,
    delay: i * 0.03,
  }
})

function ConfettiBurst({ active }: Readonly<{ active: boolean }>) {
  return (
    <AnimatePresence>
      {active &&
        CONFETTI.map((dot) => (
          <motion.div
            key={dot.delay}
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 rounded-full bg-[#00d4ff]"
            style={{
              width: dot.size,
              height: dot.size,
              marginLeft: -dot.size / 2,
              marginTop: -dot.size / 2,
            }}
            initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
            animate={{ x: dot.x, y: dot.y, opacity: 0, scale: 0.2 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, delay: dot.delay, ease: 'easeOut' }}
          />
        ))}
    </AnimatePresence>
  )
}

// ─── Input field ──────────────────────────────────────────────────────────────
function Field({
  label,
  id,
  children,
}: Readonly<{
  label: string;
  id: string;
  children: React.ReactNode;
}>) {
  return (
    <div className="flex flex-col gap-1">
      <label
        htmlFor={id}
        className="font-body text-sm text-[var(--text-muted)]"
      >
        {label}
      </label>
      {children}
    </div>
  );
}

const inputBase =
  "w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] px-4 py-3 font-body text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/50 outline-none transition-[border-color,box-shadow] duration-200 focus:border-[#00d4ff]/50 focus:ring-1 focus:ring-[#00d4ff]/20";

// ─── Contact info row ─────────────────────────────────────────────────────────
function InfoRow({
  icon,
  href,
  children,
}: Readonly<{
  icon: React.ReactNode;
  href?: string;
  children: React.ReactNode;
}>) {
  const Tag = href ? "a" : "div";
  return (
    <Tag
      {...(href
        ? {
            href,
            target: href.startsWith("http") ? "_blank" : undefined,
            rel: href.startsWith("http") ? "noopener noreferrer" : undefined,
          }
        : {})}
      data-cursor-hover
      className="group flex cursor-pointer items-center gap-3 font-body text-sm text-[var(--text-muted)] transition-colors duration-200 hover:text-[var(--text-primary)]"
    >
      <span className="shrink-0 text-[#00d4ff]">{icon}</span>
      {children}
    </Tag>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────
export default function Contact() {
  const { ref, inView } = useInView({ threshold: 0.08, triggerOnce: true });

  const [form, setForm] = useState<FormValues>({
    name: "",
    email: "",
    message: "",
  });
  const [sendState, setSendState] = useState<SendState>("idle");

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    },
    [],
  );

  const handleSubmit = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (sendState !== "idle") return;
      setSendState("loading");
      // Simulate async send — swap for EmailJS / Resend later
      setTimeout(() => {
        setSendState("success");
        setForm({ name: "", email: "", message: "" });
      }, 1500);
    },
    [sendState],
  );

  return (
    <SectionWrapper
      id="contact"
      className="relative overflow-hidden bg-[var(--background)] py-28 px-6 md:px-12"
    >
      {/* ── Bottom-centre radial glow ──────────────────────────── */}
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 z-0"
        style={{
          width: 800,
          height: 800,
          background:
            "radial-gradient(circle, rgba(0,212,255,0.04) 0%, transparent 65%)",
        }}
        aria-hidden="true"
      />

      <div ref={ref} className="relative z-10 mx-auto max-w-6xl">
        {/* ── Main grid ─────────────────────────────────────────── */}
        <div className="grid grid-cols-1 gap-16 md:grid-cols-2 md:gap-20 items-start">
          {/* ── LEFT ─────────────────────────────────────────────── */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4 }}
              className="mb-4 font-body text-sm font-semibold uppercase tracking-[0.2em] text-[#00d4ff]"
            >
              — Let's Talk
            </motion.p>

            {/* Headline */}
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="font-display font-black leading-[1.08] text-[var(--text-primary)]"
              style={{ fontSize: "clamp(40px, 6vw, 72px)" }}
            >
              Have a project
              <br />
              in{" "}
              <span className="bg-gradient-to-r from-[#00d4ff] to-[#0070ff] bg-clip-text text-transparent">
                mind?
              </span>
            </motion.h2>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-4 max-w-sm font-body text-base leading-relaxed text-[var(--text-muted)]"
            >
              I'm open to full-time roles, freelance projects, and exciting
              collaborations. Let's build something great together.
            </motion.p>

            {/* Contact info */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 flex flex-col gap-4"
            >
              <InfoRow
                icon={<Mail size={18} />}
                href="mailto:hazeezadediran@gmail.com"
              >
                hazeezadediran@gmail.com
              </InfoRow>
              <InfoRow icon={<Phone size={18} />} href="tel:+601127127499">
                +601127127499
              </InfoRow>
              <InfoRow icon={<MapPin size={18} />}>
                Kuala Lumpur, Malaysia
              </InfoRow>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-6 flex items-center gap-4"
            >
              {[
                {
                  Icon: GithubIcon,
                  label: "GitHub",
                  href: "https://github.com/Abdl-Azeez",
                },
                {
                  Icon: LinkedinIcon,
                  label: "LinkedIn",
                  href: "https://linkedin.com/in/abdl-azeez",
                },
              ].map(({ Icon, label, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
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

            {/* Floating envelope illustration */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-12 hidden md:block"
            >
              <ParallaxLayer speed={0.15}>
                <motion.div
                  animate={{ y: [-8, 8, -8] }}
                  transition={{
                    duration: 3,
                    ease: "easeInOut",
                    repeat: Infinity,
                  }}
                >
                  <EnvelopeIllustration />
                </motion.div>
              </ParallaxLayer>
            </motion.div>
          </div>

          {/* ── RIGHT — contact form ──────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-5"
              noValidate
            >
              <Field label="Name" id="contact-name">
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  placeholder="Your name"
                  value={form.name}
                  onChange={handleChange}
                  className={inputBase}
                />
              </Field>

              <Field label="Email" id="contact-email">
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={handleChange}
                  className={inputBase}
                />
              </Field>

              <Field label="Message" id="contact-message">
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Tell me about your project..."
                  value={form.message}
                  onChange={handleChange}
                  className={`${inputBase} resize-none`}
                />
              </Field>

              {/* Submit button */}
              <div className="relative mt-1">
                <ConfettiBurst active={sendState === "success"} />
                <motion.button
                  type="submit"
                  disabled={sendState === "loading" || sendState === "success"}
                  whileHover={
                    sendState === "idle"
                      ? { y: -2, filter: "brightness(1.1)" }
                      : {}
                  }
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="relative w-full overflow-hidden rounded-xl bg-[#00d4ff] py-4 font-body font-semibold text-[var(--background)] transition-[filter] duration-200 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00d4ff]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {sendState === "idle" && (
                      <motion.span
                        key="idle"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.18 }}
                        className="flex items-center justify-center gap-2"
                      >
                        Send Message
                      </motion.span>
                    )}
                    {sendState === "loading" && (
                      <motion.span
                        key="loading"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.18 }}
                        className="flex items-center justify-center gap-2"
                      >
                        <Spinner />
                        Sending...
                      </motion.span>
                    )}
                    {sendState === "success" && (
                      <motion.span
                        key="success"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 20,
                        }}
                        className="flex items-center justify-center gap-2"
                      >
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{
                            type: "spring",
                            stiffness: 500,
                            damping: 18,
                            delay: 0.05,
                          }}
                        >
                          ✓
                        </motion.span>
                        Message Sent!
                      </motion.span>
                    )}
                    {sendState === "error" && (
                      <motion.span
                        key="error"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex items-center justify-center gap-2"
                      >
                        Something went wrong. Try again.
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              </div>

              {/* Reset after success */}
              {sendState === "success" && (
                <motion.button
                  type="button"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  onClick={() => setSendState("idle")}
                  className="font-body text-xs text-[var(--text-muted)] underline underline-offset-2 hover:text-[var(--text-primary)]"
                >
                  Send another message
                </motion.button>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}

