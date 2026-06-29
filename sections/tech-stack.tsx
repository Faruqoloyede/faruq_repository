import { SectionHeading } from "@/components/section-heading";
import { logoCloud } from "@/constants/site";

export function TechStack() {
  const row = [...logoCloud, ...logoCloud];

  return (
    <section className="py-24">
      <div className="section-shell">
        <SectionHeading eyebrow="Tech Stack" title="Tools I use to ship refined interfaces." />
        <div className="masked-fade overflow-hidden">
          <div className="flex w-max animate-[scroll_28s_linear_infinite] gap-4">
            {row.map((logo, index) => (
              <div key={`${logo}-${index}`} className="glass flex h-20 min-w-40 items-center justify-center rounded-3xl px-6 font-display text-lg font-semibold text-neutral-950">
                {logo}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
