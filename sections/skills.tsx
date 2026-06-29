"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion";
import { skillCategories } from "@/constants/site";

export function Skills() {
  return (
    <section id="skills" className="py-24">
      <div className="section-shell">
        <SectionHeading eyebrow="Skills" title="A focused stack for polished web applications." />
        <div className="grid gap-5 md:grid-cols-2">
          {skillCategories.map((category, index) => (
            <Reveal key={category.title} delay={index * 0.08} className="glass rounded-[28px] p-6">
              <h3 className="font-display text-2xl font-semibold">{category.title}</h3>
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {category.skills.map((skill) => (
                  <motion.div
                    key={skill}
                    whileHover={{ y: -6, scale: 1.03 }}
                    className="rounded-2xl border border-black/10 bg-white/70 px-4 py-4 text-sm font-semibold text-neutral-800 transition hover:-translate-y-1 hover:border-black/30 hover:bg-neutral-950 hover:text-white"
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
