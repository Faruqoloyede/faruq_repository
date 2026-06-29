import {
  Code2,
  DatabaseZap,
  Gauge,
  Github,
  LayoutTemplate,
  MonitorSmartphone,
  Sparkles
} from "lucide-react";
import type { NavItem, Project, Service, SkillCategory } from "@/types";

export const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" }
];

export const techIcons = ["HTML", "CSS", "JS", "TS", "React", "Next", "Tailwind", "Firebase", "Python"];

export const stats = [
  { label: "Years learning", value: "3+" },
  { label: "Projects completed", value: "18+" },
  { label: "Technologies used", value: "14+" }
];

export const skillCategories: SkillCategory[] = [
  { title: "Frontend", skills: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"] },
  { title: "Backend", skills: ["Node.js", "Firebase"] },
  { title: "Programming", skills: ["Python"] },
  { title: "Tools", skills: ["Git", "GitHub", "VS Code", "Figma"] }
];

export const experiences = [
  {
    period: "2026",
    title: "Frontend Developer",
    company: "Independent Projects",
    description: "Designing and building production-minded Next.js interfaces with responsive layouts, API integrations, and accessible UX."
  },
  {
    period: "2025",
    title: "React & Firebase Builder",
    company: "Project-Based Learning",
    description: "Created real-world platforms with authentication flows, dashboard states, reusable components, and cloud-backed data."
  },
  {
    period: "2024",
    title: "Web Foundations",
    company: "Self-Directed Learning",
    description: "Developed strong fundamentals across HTML, CSS, JavaScript, Git, UI implementation, and performance-focused frontend habits."
  }
];

export const projects: Project[] = [
  {
    title: "AI Note Summarizer",
    category: "AI",
    description: "A focused AI workspace that turns long notes into clear summaries, action items, and structured study cards.",
    image: "/projects/ai-note.svg",
    technologies: ["Next.js", "TypeScript", "AI", "Tailwind"],
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    title: "Phone Repair Platform",
    category: "SaaS",
    description: "Repair booking, service tracking, and customer communication flows for a modern device-repair business.",
    image: "/projects/repair.svg",
    technologies: ["React", "Firebase", "Tailwind"],
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    title: "Beyond Thread Atelier",
    category: "Commerce",
    description: "A premium fashion storefront concept with refined editorial layouts, collection pages, and smooth product discovery.",
    image: "/projects/atelier.svg",
    technologies: ["Next.js", "Commerce", "Framer Motion"],
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    title: "Social Media Platform",
    category: "Social",
    description: "A social app prototype with profiles, post feeds, interaction states, and responsive content surfaces.",
    image: "/projects/social.svg",
    technologies: ["React", "Node.js", "Firebase"],
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    title: "Car Dealership Website",
    category: "Business",
    description: "A fast dealership experience with inventory filtering, rich vehicle cards, and clear conversion paths.",
    image: "/projects/cars.svg",
    technologies: ["Next.js", "Tailwind", "SEO"],
    liveUrl: "#",
    githubUrl: "#"
  }
];

export const services: Service[] = [
  { title: "Frontend Development", description: "Component-driven React and Next.js interfaces built for clarity, speed, and scale.", icon: Code2 },
  { title: "Responsive Website Design", description: "Mobile-first layouts that feel intentional across phones, tablets, and desktops.", icon: MonitorSmartphone },
  { title: "Firebase Integration", description: "Authentication, database flows, and product features powered by Firebase.", icon: DatabaseZap },
  { title: "UI Implementation", description: "Pixel-aware implementation from Figma or creative direction into polished production UI.", icon: LayoutTemplate },
  { title: "Web Performance Optimization", description: "Practical speed, accessibility, image, and SEO improvements for better user experience.", icon: Gauge }
];

export const testimonials = [
  {
    quote: "Faruq brings a rare mix of visual taste and engineering discipline. The result felt clean, fast, and genuinely premium.",
    name: "Aisha Bello",
    role: "Product Founder"
  },
  {
    quote: "He turns rough ideas into interfaces that are easy to use and easy to trust. Communication was clear from start to finish.",
    name: "Daniel Okafor",
    role: "Startup Lead"
  },
  {
    quote: "The site looked modern on day one, but the small interaction details are what made it feel expensive.",
    name: "Mariam Lawal",
    role: "Creative Director"
  }
];

export const logoCloud = ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind", "Firebase", "Python", "GitHub", "Figma", "VS Code"];

export const socials = [
  { label: "GitHub", href: "https://github.com/", icon: Github },
  { label: "LinkedIn", href: "https://linkedin.com/", icon: Sparkles },
  { label: "X", href: "https://x.com/", icon: Sparkles }
];
