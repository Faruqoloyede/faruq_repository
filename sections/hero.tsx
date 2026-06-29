"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, Download, Mail, Sparkles } from "lucide-react";
import { MagneticButton } from "@/components/motion";
import { techIcons } from "@/constants/site";

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pb-20 pt-32">
      <div className="absolute inset-0 bg-radial-grid bg-[length:28px_28px] opacity-50" />
      <motion.div
        className="absolute left-[8%] top-28 size-72 rounded-full bg-black/8 blur-3xl"
        animate={{ x: [0, 38, -12, 0], y: [0, 24, -18, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-24 right-[8%] size-96 rounded-full bg-neutral-400/20 blur-3xl"
        animate={{ x: [0, -42, 18, 0], y: [0, -28, 22, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="section-shell relative grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/70 px-4 py-2 text-sm text-neutral-700 shadow-sm">
            <Sparkles size={16} />
            Available for frontend projects
          </div>
          <h1 className="font-display text-5xl font-semibold tracking-tight text-neutral-950 sm:text-6xl lg:text-7xl">
            Hi, I&apos;m <span className="text-gradient">Faruq Oloyede</span>
          </h1>
          <p className="mt-6 text-lg font-medium text-neutral-700 sm:text-xl">
            Frontend Developer • Next.js Developer • Future Machine Learning Engineer
          </p>
          <p className="mt-6 max-w-2xl text-base leading-8 text-neutral-600 sm:text-lg">
            I create scalable, elegant web applications with clean interfaces, thoughtful interactions, and reliable frontend architecture while continuously learning AI and machine learning.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <MagneticButton href="#projects">View Projects</MagneticButton>
            <MagneticButton href="/Faruq-Oloyede-CV.pdf" variant="secondary">
              <Download className="mr-2 size-4" /> Download CV
            </MagneticButton>
            <MagneticButton href="#contact" variant="secondary">
              <Mail className="mr-2 size-4" /> Contact Me
            </MagneticButton>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.12 }}
          className="relative mx-auto aspect-square w-full max-w-[520px]"
        >
          <motion.div
            className="absolute inset-8 rounded-[36px] bg-premium-gradient opacity-70 blur-2xl"
            animate={{ rotate: [0, 8, -6, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          />
          <div className="glass relative h-full overflow-hidden rounded-[32px] p-5">
            <Image src="/profile.svg" alt="Illustrated portrait of Faruq Oloyede" fill priority className="object-cover p-5 grayscale" />
          </div>
          {techIcons.map((tech, index) => {
            const angle = (index / techIcons.length) * Math.PI * 2;
            return (
              <motion.span
                key={tech}
                className="absolute hidden rounded-full border border-black/10 bg-white/80 px-3 py-2 text-xs font-semibold text-neutral-950 shadow-glass backdrop-blur md:inline-flex"
                style={{
                  left: `${50 + Math.cos(angle) * 45}%`,
                  top: `${50 + Math.sin(angle) * 45}%`
                }}
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3 + index * 0.2, repeat: Infinity, ease: "easeInOut" }}
              >
                {tech}
              </motion.span>
            );
          })}
        </motion.div>
      </div>

      <a href="#about" aria-label="Scroll to about section" className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 rounded-full border border-black/10 p-3 text-neutral-500 md:block">
        <ArrowDown size={18} />
      </a>
    </section>
  );
}
