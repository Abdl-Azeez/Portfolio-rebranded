import { useState } from 'react'
import { AnimatePresence, motion, MotionConfig } from 'framer-motion'

import { ThemeProvider } from "@/context/ThemeContext";
import Preloader from "@/components/Preloader";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        {/* Custom cursor — always rendered at root level */}
        <CustomCursor />

        {/* Preloader */}
        <AnimatePresence mode="wait">
          {isLoading && (
            <Preloader key="preloader" onComplete={() => setIsLoading(false)} />
          )}
        </AnimatePresence>

        {/* Main site — fades in after preloader completes */}
        {!isLoading && (
          <motion.div
            className="relative min-h-screen bg-[var(--background)] text-[var(--text-primary)] font-body"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Navbar />
            <main>
              <Hero />
              <About />
              <Experience />
              <Skills />
              <Projects />
              <Contact />
            </main>
            <Footer />
          </motion.div>
        )}
      </MotionConfig>
    </ThemeProvider>
  );
}
