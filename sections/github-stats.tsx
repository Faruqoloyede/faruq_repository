import { Github, GitFork, Star, Users } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep"];
const metrics = [
  { label: "Repositories", value: "24", icon: GitFork },
  { label: "Followers", value: "120+", icon: Users },
  { label: "Stars earned", value: "80+", icon: Star },
  { label: "Top language", value: "TypeScript", icon: Github }
];

export function GithubStats() {
  return (
    <section className="py-24">
      <div className="section-shell">
        <SectionHeading eyebrow="GitHub" title="Consistent practice, visible progress." description="Dummy stats are included as placeholders until live GitHub API credentials or a username are connected." />
        <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          <Reveal className="glass rounded-[28px] p-6">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="font-display text-xl font-semibold">Contribution Graph</h3>
              <span className="text-sm text-neutral-500">2026 activity</span>
            </div>
            <div className="grid grid-cols-9 gap-3">
              {months.map((month, monthIndex) => (
                <div key={month} className="space-y-2">
                  <p className="text-xs text-neutral-500">{month}</p>
                  {Array.from({ length: 7 }).map((_, dayIndex) => {
                    const level = (monthIndex * 3 + dayIndex * 5) % 5;
                    const colors = ["bg-black/5", "bg-black/10", "bg-black/20", "bg-black/35", "bg-black/55"];
                    return <div key={dayIndex} className={`aspect-square rounded-[5px] ${colors[level]}`} />;
                  })}
                </div>
              ))}
            </div>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {metrics.map((metric, index) => (
              <Reveal key={metric.label} delay={index * 0.06} className="glass rounded-3xl p-5">
                <metric.icon className="mb-4 text-neutral-500" size={22} />
                <p className="font-display text-2xl font-semibold">{metric.value}</p>
                <p className="mt-1 text-sm text-neutral-500">{metric.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
