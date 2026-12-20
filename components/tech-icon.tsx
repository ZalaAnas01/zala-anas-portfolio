"use client";

import type { IconType } from "react-icons";
import {
  FaChartLine,
  FaCode,
  FaCss3Alt,
  FaDatabase,
  FaFlask,
  FaHtml5,
  FaJs,
  FaMicrochip,
  FaNodeJs,
  FaReact,
  FaServer,
} from "react-icons/fa6";
import {
  SiArduino,
  SiCplusplus,
  SiEspressif,
  SiExpress,
  SiMongodb,
  SiSocketdotio,
  SiThreedotjs,
  SiVercel,
  SiVite,
} from "react-icons/si";
import { IoSparkles } from "react-icons/io5";

const ICON_MAP: Record<string, { icon: IconType; label: string; color: string }> = {
  react: { icon: FaReact, label: "React 18", color: "#61DAFB" },
  vite: { icon: SiVite, label: "Vite", color: "#a78bfa" },
  three: { icon: SiThreedotjs, label: "Three.js", color: "#FFFFFF" },
  node: { icon: FaNodeJs, label: "Node.js", color: "#68A063" },
  express: { icon: SiExpress, label: "Express.js", color: "#E2E8F0" },
  mongo: { icon: SiMongodb, label: "MongoDB", color: "#47A248" },
  socketio: { icon: SiSocketdotio, label: "Socket.IO", color: "#FFFFFF" },
  esp32: { icon: SiEspressif, label: "ESP32", color: "#F87171" },
  arduino: { icon: SiArduino, label: "Arduino", color: "#22D3EE" },
  cpp: { icon: SiCplusplus, label: "C/C++", color: "#60A5FA" },
  html: { icon: FaHtml5, label: "HTML5", color: "#F97316" },
  css: { icon: FaCss3Alt, label: "CSS3", color: "#38BDF8" },
  js: { icon: FaJs, label: "JavaScript", color: "#FACC15" },
  vercel: { icon: SiVercel, label: "Vercel", color: "#FFFFFF" },
  ai: { icon: IoSparkles, label: "AI Concept", color: "#CBACF9" },
  analytics: { icon: FaChartLine, label: "Analytics", color: "#38BDF8" },
  database: { icon: FaDatabase, label: "Database", color: "#34D399" },
  server: { icon: FaServer, label: "REST API", color: "#93C5FD" },
  flask: { icon: FaFlask, label: "3D Lab", color: "#C084FC" },
  chip: { icon: FaMicrochip, label: "IoT", color: "#34D399" },
  code: { icon: FaCode, label: "Code", color: "#CBACF9" },
  cpu: { icon: FaMicrochip, label: "MCU", color: "#F87171" },
};

export function TechIcon({
  name,
  className = "h-4 w-4",
  monochrome = false,
}: {
  name: string;
  className?: string;
  monochrome?: boolean;
}) {
  const entry = ICON_MAP[name] ?? ICON_MAP.code;
  const Icon = entry.icon;
  return (
    <Icon
      className={className}
      style={monochrome ? undefined : { color: entry.color }}
      aria-label={entry.label}
      title={entry.label}
    />
  );
}

export function getTechLabel(name: string): string {
  return ICON_MAP[name]?.label ?? name;
}
