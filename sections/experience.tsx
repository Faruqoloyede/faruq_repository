import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion";
import { experiences } from "@/constants/site";

export function Experience() {
  return (
    <section id="experience" className="py-24">
      <div className="section-shell">
        <SectionHeading eyebrow="Experience" title="A learning path shaped by real product problems." />
        <div className="relative mx-auto max-w-4xl">
          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-black via-neutral-400 to-transparent sm:left-1/2" />
          {experiences.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.08} className={`relative mb-8 flex ${index % 2 ? "sm:justify-end" : "sm:justify-start"}`}>
              <div className="absolute left-[10px] top-8 size-3 rounded-full bg-black ring-4 ring-black/10 sm:left-1/2 sm:-translate-x-1/2" />
              <div className="glass ml-12 w-full rounded-[28px] p-6 sm:ml-0 sm:w-[45%]">
                <p className="text-sm font-semibold text-neutral-500">{item.period}</p>
                <h3 className="mt-2 font-display text-xl font-semibold text-neutral-950">{item.title}</h3>
                <p className="mt-1 text-sm text-neutral-500">{item.company}</p>
                <p className="mt-4 leading-7 text-neutral-600">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
