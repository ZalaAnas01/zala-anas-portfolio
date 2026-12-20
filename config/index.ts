import type { Metadata } from "next";

export const links = {
  ownerName: "Zala Anas",
  ownerFullName: "ZALA ANAS",
  ownerRole: "Diploma Student | Aspiring Technology & IoT Developer",
  ownerLocation: "Palanpur, Gujarat, India",
  ownerEmail: "zalaanas062@gmail.com",
  ownerPhone: "6356260750",
  ownerPhoneHref: "tel:+916356260750",
  github: "https://github.com/ZalaAnas01",
  githubHandle: "ZalaAnas01",
  sourceCode: "https://github.com/ZalaAnas01",
} as const;

export const siteConfig: Metadata = {
  title: `${links.ownerName} — Technology & IoT Developer Portfolio`,
  description:
    "Portfolio of Zala Anas — Diploma IT student at Government Polytechnic Palanpur specializing in full-stack MERN development, interactive 3D web labs (Three.js / React Three Fiber), and ESP32 IoT systems.",
  keywords: [
    "Zala Anas",
    "portfolio",
    "Government Polytechnic Palanpur",
    "Diploma IT",
    "3D Chemistry Lab",
    "3DChem",
    "ESP32",
    "IoT Nursing Call Bell",
    "Three.js",
    "React Three Fiber",
    "MERN Stack",
    "MongoDB",
    "Express.js",
    "Node.js",
    "Socket.IO",
    "Arduino",
    "IBM SkillsBuild",
    "Next.js",
    "Vercel",
  ],
  authors: {
    name: links.ownerName,
    url: links.github,
  },
};
