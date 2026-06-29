"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useState } from "react";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion";
import { testimonials } from "@/constants/site";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const current = testimonials[index];

  function move(direction: number) {
    setIndex((value) => (value + direction + testimonials.length) % testimonials.length);
  }

  return (
    <section id="testimonials" className="py-24">
      <div className="section-shell">
        <SectionHeading eyebrow="Testimonials" title="Kind words from product-minded collaborators." />
        <Reveal className="mx-auto max-w-3xl">
          <div className="glass relative overflow-hidden rounded-[32px] p-8 sm:p-10">
            <Quote className="mb-8 text-neutral-500" size={34} />
            <AnimatePresence mode="wait">
              <motion.div
                key={current.name}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.35 }}
              >
                <p className="font-display text-2xl leading-10 text-neutral-950 sm:text-3xl">&quot;{current.quote}&quot;</p>
                <div className="mt-8">
                  <p className="font-semibold text-neutral-950">{current.name}</p>
                  <p className="text-sm text-neutral-500">{current.role}</p>
                </div>
              </motion.div>
            </AnimatePresence>
            <div className="mt-8 flex gap-3">
              <button aria-label="Previous testimonial" onClick={() => move(-1)} className="inline-flex size-11 items-center justify-center rounded-full border border-black/10 text-neutral-950">
                <ChevronLeft size={18} />
              </button>
              <button aria-label="Next testimonial" onClick={() => move(1)} className="inline-flex size-11 items-center justify-center rounded-full bg-black text-white">
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
