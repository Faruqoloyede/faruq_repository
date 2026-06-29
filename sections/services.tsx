"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion";
import { services } from "@/constants/site";

export function Services() {
  return (
    <section id="services" className="py-24">
      <div className="section-shell">
        <SectionHeading eyebrow="Services" title="Frontend work that turns ideas into usable systems." />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={index * 0.06}>
              <motion.div whileHover={{ y: -8 }} className="glass h-full rounded-[28px] p-6">
                <div className="mb-5 inline-flex size-12 items-center justify-center rounded-2xl bg-black text-white">
                  <service.icon size={22} />
                </div>
                <h3 className="font-display text-xl font-semibold text-neutral-950">{service.title}</h3>
                <p className="mt-3 leading-7 text-neutral-600">{service.description}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
