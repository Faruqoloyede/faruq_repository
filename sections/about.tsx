"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion";
import { stats } from "@/constants/site";

const timeline = ["Frontend foundations", "React architecture", "Next.js products", "AI and ML learning path"];

export function About() {
  return (
    <section id="about" className="py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="About"
          title="Design-sensitive engineering for real digital products."
          description="I care about the details users feel: loading speed, layout rhythm, accessible interactions, and interfaces that make complex products feel calm."
        />
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal className="glass relative min-h-[460px] overflow-hidden rounded-[28px]">
            <Image src="/about.svg" alt="Workspace illustration for Faruq Oloyede" fill className="object-cover grayscale" />
          </Reveal>
          <div className="space-y-6">
            <Reveal className="glass rounded-[28px] p-6 sm:p-8">
              <p className="text-lg leading-9 text-neutral-600">
                I&apos;m a frontend developer focused on building responsive, scalable web applications using React, Next.js, TypeScript, Tailwind CSS, and Firebase. My work blends clean UI implementation with practical engineering decisions, and I&apos;m actively growing toward machine learning so I can build smarter product experiences.
              </p>
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-3">
              {stats.map((stat, index) => (
                <Reveal key={stat.label} delay={index * 0.08} className="glass rounded-3xl p-6">
                  <motion.p className="font-display text-4xl font-semibold text-neutral-950" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
                    {stat.value}
                  </motion.p>
                  <p className="mt-2 text-sm text-neutral-500">{stat.label}</p>
                </Reveal>
              ))}
            </div>
            <Reveal className="glass rounded-[28px] p-6">
              <div className="space-y-5">
                {timeline.map((item, index) => (
                  <div key={item} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <span className="size-3 rounded-full bg-black shadow-[0_0_24px_rgba(0,0,0,0.18)]" />
                      {index !== timeline.length - 1 ? <span className="h-10 w-px bg-black/10" /> : null}
                    </div>
                    <p className="text-sm font-medium text-neutral-700">{item}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
