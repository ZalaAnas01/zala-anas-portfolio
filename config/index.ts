import type { Metadata } from "next";

export const links = {
  ownerName: "Zala Anas",
  firstName: "Anas",
  role: "Diploma Student | Aspiring Full-Stack, 3D Web & IoT Developer",
  location: "Palanpur, Gujarat, India",
  phone: "6356260750",
  phoneHref: "tel:+916356260750",
  ownerEmail: "zalaanas062@gmail.com",
  github: "https://github.com/ZalaAnas01",
  githubHandle: "@ZalaAnas01",
  portfolio: "https://zala-anas-portfolio.vercel.app",
  resumePdf: "/Zala_Anas_Resume.pdf",
  sourceCode: "https://github.com/ZalaAnas01",
} as const;

export const siteConfig: Metadata = {
  title: `${links.ownerName} | Full-Stack, 3D Web & IoT Developer`,
  description:
    "Resume portfolio of Zala Anas — Diploma IT Engineering student at Government Polytechnic Palanpur building full-stack web apps, interactive 3D chemistry simulations, AI-assisted e-commerce platforms, and ESP32 IoT systems.",
  keywords: [
    "Zala Anas",
    "portfolio",
    "resume",
    "full-stack developer",
    "3D web developer",
    "IoT developer",
    "ESP32",
    "Three.js",
    "React Three Fiber",
    "Next.js",
    "TypeScript",
    "PostgreSQL",
    "MongoDB",
    "Node.js",
    "Express.js",
    "Government Polytechnic Palanpur",
    "3DChem",
    "PRIME CLOTHES",
  ] as Array<string>,
  authors: {
    name: links.ownerName,
    url: links.github,
  },
} as const;
