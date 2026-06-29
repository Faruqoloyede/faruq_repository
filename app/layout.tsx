import type { Metadata } from "next";
import { Geist, Sora } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap"
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://faruq-oloyede.dev"),
  title: {
    default: "Faruq Oloyede | Frontend Developer",
    template: "%s | Faruq Oloyede"
  },
  description:
    "Premium portfolio for Faruq Oloyede, a frontend developer building scalable Next.js products and learning AI and machine learning.",
  keywords: ["Faruq Oloyede", "Frontend Developer", "Next.js Developer", "React", "Portfolio"],
  authors: [{ name: "Faruq Oloyede" }],
  openGraph: {
    title: "Faruq Oloyede | Frontend Developer",
    description: "Scalable web applications, polished UI systems, and thoughtful frontend engineering.",
    url: "https://faruq-oloyede.dev",
    siteName: "Faruq Oloyede Portfolio",
    images: [{ url: "/og.svg", width: 1200, height: 630, alt: "Faruq Oloyede portfolio preview" }],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Faruq Oloyede | Frontend Developer",
    description: "Frontend Developer, Next.js Developer, and future Machine Learning Engineer.",
    images: ["/og.svg"]
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable} ${sora.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
