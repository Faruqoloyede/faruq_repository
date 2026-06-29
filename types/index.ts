import type { LucideIcon } from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
};

export type SkillCategory = {
  title: string;
  skills: string[];
};

export type Project = {
  title: string;
  category: "AI" | "SaaS" | "Commerce" | "Social" | "Business";
  description: string;
  image: string;
  technologies: string[];
  liveUrl: string;
  githubUrl: string;
};

export type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
};
