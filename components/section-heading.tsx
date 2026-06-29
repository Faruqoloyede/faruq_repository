import { Reveal } from "@/components/motion";

export function SectionHeading({
  eyebrow,
  title,
  description
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <Reveal className="mx-auto mb-12 max-w-3xl text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-neutral-500">{eyebrow}</p>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-neutral-950 sm:text-5xl">{title}</h2>
      {description ? <p className="mt-5 text-base leading-8 text-neutral-600 sm:text-lg">{description}</p> : null}
    </Reveal>
  );
}
