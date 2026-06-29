"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { navItems } from "@/constants/site";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between rounded-full border border-black/10 bg-white/72 px-4 shadow-glass backdrop-blur-2xl">
        <a href="#home" className="font-display text-sm font-bold tracking-wide text-neutral-950 sm:text-base">
          Faruq<span className="text-neutral-500">.</span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={cn(
                "relative rounded-full px-3 py-2 text-sm text-neutral-600 transition hover:text-neutral-950",
                active === item.href && "text-neutral-950"
              )}
            >
              {active === item.href ? (
                <motion.span layoutId="active-nav" className="absolute inset-0 rounded-full bg-black/8" />
              ) : null}
              <span className="relative">{item.label}</span>
            </a>
          ))}
        </div>

        <a href="#contact" className="hidden rounded-full bg-black px-4 py-2 text-sm font-semibold text-white md:inline-flex">
          Hire Me
        </a>

        <button
          aria-label="Toggle navigation menu"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex size-10 items-center justify-center rounded-full border border-black/10 text-neutral-950 lg:hidden"
        >
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            className="mx-auto mt-3 grid max-w-6xl gap-1 rounded-3xl border border-black/10 bg-white/95 p-3 shadow-glass backdrop-blur-2xl lg:hidden"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn("rounded-2xl px-4 py-3 text-sm text-neutral-600", active === item.href && "bg-black/8 text-neutral-950")}
              >
                {item.label}
              </a>
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
