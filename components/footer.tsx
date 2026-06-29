"use client";

import { ArrowUp, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { socials } from "@/constants/site";

export function Footer() {
  return (
    <footer className="border-t border-black/10 py-10">
      <div className="section-shell flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-lg font-semibold">Faruq Oloyede</p>
          <p className="mt-1 text-sm text-neutral-500">Frontend Developer • Next.js Developer</p>
        </div>
        <div className="flex items-center gap-3">
          {socials.map((social) => (
            <a key={social.label} href={social.href} aria-label={social.label} className="glass inline-flex size-11 items-center justify-center rounded-full text-neutral-600 transition hover:text-neutral-950">
              <social.icon size={18} />
            </a>
          ))}
          <a href="mailto:hello@example.com" aria-label="Email Faruq" className="glass inline-flex size-11 items-center justify-center rounded-full text-neutral-600 transition hover:text-neutral-950">
            <Mail size={18} />
          </a>
          <motion.a href="#home" aria-label="Back to top" whileHover={{ y: -4 }} className="inline-flex size-11 items-center justify-center rounded-full bg-black text-white">
            <ArrowUp size={18} />
          </motion.a>
        </div>
      </div>
    </footer>
  );
}
