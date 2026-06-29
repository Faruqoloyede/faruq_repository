"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { useMemo, useState } from "react";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion";
import { projects } from "@/constants/site";
import { cn } from "@/lib/utils";

const filters = ["All", "AI", "SaaS", "Commerce", "Social", "Business"] as const;

export function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const visible = useMemo(() => (filter === "All" ? projects : projects.filter((project) => project.category === filter)), [filter]);

  return (
    <section id="projects" className="py-24">
      <div className="section-shell">
        <SectionHeading eyebrow="Featured Projects" title="Selected builds with product-grade presentation." />
        <Reveal className="mb-8 flex flex-wrap justify-center gap-2">
          {filters.map((item) => (
            <button key={item} onClick={() => setFilter(item)} className={cn("rounded-full border px-4 py-2 text-sm transition", filter === item ? "border-black bg-black text-white" : "border-black/10 bg-white/60 text-neutral-600 hover:text-neutral-950")}>
              {item}
            </button>
          ))}
        </Reveal>
        <div className="grid gap-6 lg:grid-cols-2">
          {visible.map((project, index) => (
            <Reveal key={project.title} delay={index * 0.06}>
              <motion.article whileHover={{ y: -8 }} className="glass group overflow-hidden rounded-[28px]">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={project.image} alt={`${project.title} preview`} fill className="object-cover grayscale transition duration-700 group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-display text-2xl font-semibold">{project.title}</h3>
                    <span className="rounded-full bg-black/8 px-3 py-1 text-xs text-neutral-700">{project.category}</span>
                  </div>
                  <p className="mt-4 leading-7 text-neutral-600">{project.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="rounded-full border border-black/10 bg-white/60 px-3 py-1 text-xs text-neutral-600">{tech}</span>
                    ))}
                  </div>
                  <div className="mt-6 flex gap-3">
                    <a href={project.liveUrl} className="inline-flex items-center gap-2 rounded-full bg-black px-4 py-2 text-sm font-semibold text-white">
                      <ExternalLink size={16} /> Live Demo
                    </a>
                    <a href={project.githubUrl} className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/60 px-4 py-2 text-sm font-semibold text-neutral-950">
                      <Github size={16} /> GitHub
                    </a>
                  </div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
