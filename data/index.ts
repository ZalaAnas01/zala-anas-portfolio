export const navItems = [
  { name: "About", link: "#about" },
  { name: "Projects", link: "#projects" },
  { name: "Skills", link: "#skills" },
  { name: "Credentials", link: "#experience" },
  { name: "Resume", link: "#resume" },
  { name: "Contact", link: "#contact" },
] as const;

export const professionalSummary =
  "Motivated Diploma IT student with hands-on experience in full-stack web development, interactive 3D learning applications, AI-assisted e-commerce platforms, and ESP32 Internet of Things (IoT) solutions. Featured GitHub projects include a full-stack 3D Chemistry Lab (3DChem), an ESP32 IoT-Based Nursing Call Bell System, and PRIME CLOTHES — ECommerce Hub (TypeScript, PostgreSQL, OpenAI). Focused on problem-solving, teamwork, and practical engineering to build reliable, user-focused applications.";

export const education = {
  degree: "Diploma in Information Technology Engineering",
  institute: "Government Polytechnic Palanpur, Gujarat",
  semester: "5th Semester (Academic Year 2026–2027)",
  cgpa: "6.50 CGPA",
} as const;

export const achievement = {
  title: "First Rank – SSIP Innovative Idea / Project Exhibition",
  event: "New Palanpur for New India 3.0, SSIP Cell",
  institute: "Government Polytechnic Palanpur",
  date: "9 April 2025",
  description:
    "Presented an AI Expense Tracker concept in the Information Technology category and received First Rank.",
} as const;

export const certification = {
  title: "IBM SkillsBuild – AI, Data Science and Agentic Systems",
  program: "GTU 2-Week SBTP 2026",
  details: "From User to Builder, BharatCares/CSRBOX — Completion Certificate",
} as const;

export const resumeMetrics = [
  { label: "Featured Repos", value: "3" },
  { label: "Current Standing", value: "6.50 CGPA" },
  { label: "SSIP Exhibition", value: "1st Rank" },
  { label: "GTU SBTP 2026", value: "Certified" },
] as const;

export const gridItems = [
  {
    id: 1,
    title:
      "Building reliable full-stack, interactive 3D web & ESP32 IoT solutions",
    description:
      "Motivated Diploma IT student combining React/Next.js/TypeScript, Three.js, PostgreSQL, MongoDB, OpenAI, and embedded Arduino C/C++ firmware.",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[58vh]",
    imgClassName: "w-full h-full opacity-75",
    titleClassName: "justify-end",
    img: "/b1.svg",
    spareImg: "",
  },
  {
    id: 2,
    title: "Based in Palanpur, Gujarat — open to remote collaboration",
    description: "IST (UTC+5:30) • Internships & Teams",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2 min-h-[260px]",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "My core stack",
    description: "Web, 3D, Databases & Embedded",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title: "Diploma in IT Engineering • 6.50 CGPA",
    description: "Government Polytechnic Palanpur (5th Sem, 2026–2027)",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/grid.svg",
    spareImg: "/b4.svg",
  },
  {
    id: 5,
    title: "First Rank — SSIP Project Exhibition (AI Expense Tracker)",
    description: "9 April 2025 • New Palanpur for New India 3.0",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60 opacity-85",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/b5.svg",
    spareImg: "/grid.svg",
  },
  {
    id: 6,
    title: "Want to discuss an internship or project?",
    description: "zalaanas062@gmail.com",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
] as const;

export type ProjectLanguage = {
  name: string;
  pct: number;
  note?: string;
  color: string;
};

export type ProjectPinoutRow = {
  component: string;
  pin: string;
  behavior: string;
};

export type ProjectItem = {
  id: number;
  title: string;
  shortTitle: string;
  category: string;
  des: string;
  img: string;
  iconLists: string[];
  link: string;
  linkLabel: string;
  liveUrl?: string;
  sourceCode: string;
  languagesText: string;
  languages: ProjectLanguage[];
  highlights: string[];
  technologiesUsed: string;
  techTags: string[];
  stats: { label: string; value: string }[];
  pinout?: ProjectPinoutRow[];
};

export const projects: ProjectItem[] = [
  {
    id: 1,
    title: "3D Chemistry Lab (3DChem)",
    shortTitle: "3DChem",
    category: "Full-Stack • 3D Web Learning",
    des: "Full-stack 3D virtual chemistry lab for interactive volumetric titrations, pH testing, precipitation, and gas evolution experiments in the browser.",
    img: "/projects/3dchem.jpg",
    iconLists: ["/re.svg", "/three.svg", "/fm.svg", "/git.svg"],
    link: "https://github.com/ZalaAnas01/3D-chemistry-lab",
    linkLabel: "GitHub Repo",
    sourceCode: "https://github.com/ZalaAnas01/3D-chemistry-lab",
    languagesText:
      "JavaScript (ES6+, 98.7%), CSS3 (0.8%), PowerShell (0.4%), HTML5 (0.1%)",
    languages: [
      { name: "JavaScript (ES6+)", pct: 98.7, color: "#CBACF9" },
      { name: "CSS3", pct: 0.8, color: "#38BDF8" },
      { name: "PowerShell", pct: 0.4, color: "#60A5FA" },
      { name: "HTML5", pct: 0.1, color: "#F472B6" },
    ],
    highlights: [
      "Built a full-stack 3D virtual chemistry lab enabling students to perform volumetric acid-base titrations, pH testing, precipitation, and gas evolution experiments interactively in the browser with 3D apparatus (beakers, conical flasks, burette stand, Bunsen burner, digital pH meter, magnetic stirrer, digital scale, condenser, fume hood), orbit presets, and live reaction animations (color transitions, bubbling, steam plumes, golden-rain precipitates).",
      "Implemented 18 practical experiments, a 64-chemical Safety Data Sheet (SDS) catalog, 60 apparatus guides, an interactive 118-element Periodic Table modal, 12 backend-graded quizzes, practical report journals, real-time classroom chat (with REST polling fallback), and Student/Teacher/Admin portals with audit logging.",
    ],
    technologiesUsed:
      "React 18 & Vite (18-view UI); Three.js, @react-three/fiber & @react-three/drei; Node.js, Express.js & Multer (Helmet, CORS, rate limiting, uploads); MongoDB & Mongoose (12 models); Socket.IO; JWT & bcryptjs; Axios, Recharts & Vercel.",
    techTags: [
      "React 18",
      "Vite",
      "Three.js",
      "R3F & Drei",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Socket.IO",
      "JWT & bcryptjs",
      "Multer",
      "Recharts",
      "Vercel",
    ],
    stats: [
      { label: "Experiments", value: "18" },
      { label: "SDS Chemicals", value: "64" },
      { label: "Apparatus Guides", value: "60" },
      { label: "DB Models", value: "12" },
    ],
  },
  {
    id: 2,
    title: "IoT-Based Nursing Call Bell System",
    shortTitle: "Nursing Call Bell",
    category: "ESP32 • Embedded IoT",
    des: "Wi-Fi ESP32 patient alert unit (Bed 01, Ward A – Room 101) with independent physical alarms and an embedded 4-view Nurse Station web dashboard.",
    img: "/projects/nursing-bell.jpg",
    iconLists: ["/c.svg", "/git.svg"],
    link: "https://github.com/ZalaAnas01/nursing-call-bell",
    linkLabel: "GitHub Repo",
    sourceCode: "https://github.com/ZalaAnas01/nursing-call-bell",
    languagesText:
      "Arduino C/C++ (100% .ino source), plus embedded HTML5, CSS3 & Vanilla JavaScript (stored in PROGMEM)",
    languages: [
      {
        name: "Arduino C/C++ (.ino + PROGMEM web UI)",
        pct: 100,
        color: "#38BDF8",
      },
    ],
    highlights: [
      "Built a Wi-Fi ESP32 patient alert unit (Bed 01, Ward A – Room 101) replacing basic wired buzzers with trackable digital alerts; physical alarms run independently so Wi-Fi outages never silence a call. Hardware: Call (GPIO 4) and Reset (GPIO 19) buttons use internal INPUT_PULLUP resistors; Call turns OFF Green LED (GPIO 18), turns ON Red LED (GPIO 2), and pulses a 2-channel Active-LOW relay/buzzer (GPIO 5) every 500 ms; Reset clears the relay immediately, logs the event, and lights the Green LED for 3 s.",
      "Engineered non-blocking Arduino C/C++ firmware (millis() timers, WiFi.setSleep(false)) hosting a 4-view Nurse Station dashboard (Dashboard, Live Alerts, Call History, Device Logs) from ESP32 PROGMEM with live /status JSON polling (1 s), /logs timestamped history (3 s, 2,500-char buffer), MM:SS duration timer, and 880 Hz Web Audio API alerts; verified across 7 hardware, GPIO, relay, and live sync tests.",
    ],
    technologiesUsed:
      "ESP32 Dev Board, Arduino C/C++ (WiFi.h, WebServer.h, PROGMEM, millis()), Tactile Push Buttons (GPIO 4 & 19), Red/Green LEDs (GPIO 2 & 18), 2-Channel Active-LOW Relay & Buzzer (GPIO 5), Embedded HTTP/JSON (/, /status, /logs), HTML5, CSS3 & Vanilla JS.",
    techTags: [
      "ESP32",
      "Arduino C/C++",
      "PROGMEM",
      "millis()",
      "HTTP/JSON API",
      "Web Audio API",
      "Active-LOW Relay",
      "INPUT_PULLUP",
      "HTML5 / CSS3 / JS",
    ],
    stats: [
      { label: "Dashboard Views", value: "4" },
      { label: "/status Poll", value: "1 s" },
      { label: "Audio Alert", value: "880 Hz" },
      { label: "Sync Tests", value: "7 Passed" },
    ],
    pinout: [
      {
        component: "Call Push Button",
        pin: "GPIO 4 (INPUT_PULLUP)",
        behavior: "Triggers alert, swaps LEDs, starts relay pulse",
      },
      {
        component: "Reset Push Button",
        pin: "GPIO 19 (INPUT_PULLUP)",
        behavior: "Clears relay immediately, logs event, Green LED 3 s",
      },
      {
        component: "Red Status LED",
        pin: "GPIO 2",
        behavior: "Turns ON during active patient alert",
      },
      {
        component: "Green Status LED",
        pin: "GPIO 18",
        behavior: "OFF on call; ON for 3 s after Reset",
      },
      {
        component: "2-Ch Active-LOW Relay & Buzzer",
        pin: "GPIO 5",
        behavior: "Pulses every 500 ms independently of Wi-Fi",
      },
    ],
  },
  {
    id: 3,
    title: "PRIME CLOTHES — ECommerce Hub",
    shortTitle: "PRIME CLOTHES",
    category: "TypeScript Monorepo • AI E-Commerce",
    des: "Full-stack Indian fashion pnpm monorepo with 10 storefront views, 4-view Admin Dashboard, Drizzle/PostgreSQL backend, and an OpenAI gpt-4o-mini assistant.",
    img: "/projects/prime-clothes.jpg",
    iconLists: ["/re.svg", "/ts.svg", "/tail.svg", "/fm.svg", "/git.svg"],
    link: "https://zalaanas01.github.io/ECommerce-Hub",
    linkLabel: "Live Demo",
    liveUrl: "https://zalaanas01.github.io/ECommerce-Hub",
    sourceCode: "https://github.com/ZalaAnas01/ECommerce-Hub",
    languagesText:
      "TypeScript (97.3%), CSS3 (1.4%), HTML5 (0.8%), JavaScript (0.4%), Shell",
    languages: [
      { name: "TypeScript", pct: 97.3, color: "#3B82F6" },
      { name: "CSS3", pct: 1.4, color: "#38BDF8" },
      { name: "HTML5", pct: 0.8, color: "#F472B6" },
      { name: "JavaScript", pct: 0.4, color: "#CBACF9" },
      { name: "Shell", pct: 0.1, color: "#94A3B8" },
    ],
    highlights: [
      "Architected a full-stack Indian fashion pnpm monorepo (prime-clothes storefront/admin SPA, api-server Express 5 backend, and shared db, api-spec/Orval codegen, api-client-react, and api-zod packages) with 10 storefront views (Home, Catalog, Product Detail, Cart, Checkout, Wishlist, Orders, Order Detail, Login, Register) plus a 4-view Admin Dashboard (Dashboard, Products, Orders, Coupons), 6 categories, 38 seeded products, and 5 coupons (PRIME10–FESTIVE30).",
      "Designed 9 PostgreSQL Drizzle ORM schema modules, 11 Express 5 REST route modules, and an OpenAI gpt-4o-mini shopping assistant (sizing XS–3XL, order tracking, shipping, returns, payments); deployed a zero-backend GitHub Pages demo mode (VITE_DEMO_MODE=true) via mockApi.ts with localStorage persistence.",
    ],
    technologiesUsed:
      "React 19, Vite 7, TypeScript 5.9, Tailwind CSS v4, Radix UI, Framer Motion, TanStack Query, Wouter, React Hook Form; Node.js 24, Express 5, OpenAI SDK (gpt-4o-mini), Pino, esbuild; PostgreSQL, Drizzle ORM, Zod, OpenAPI/Orval, pnpm & GitHub Pages.",
    techTags: [
      "React 19",
      "Vite 7",
      "TypeScript 5.9",
      "Tailwind CSS v4",
      "Radix UI",
      "TanStack Query",
      "Express 5",
      "OpenAI gpt-4o-mini",
      "PostgreSQL",
      "Drizzle ORM",
      "Zod",
      "OpenAPI / Orval",
      "pnpm",
    ],
    stats: [
      { label: "Seeded Products", value: "38" },
      { label: "Drizzle Modules", value: "9" },
      { label: "REST Routes", value: "11" },
      { label: "UI Views", value: "14 Total" },
    ],
  },
];

export type SkillGroup = {
  id: string;
  label: string;
  shortLabel: string;
  accent: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "interests",
    label: "Areas of Interest",
    shortLabel: "Focus Areas",
    accent: "text-purple border-purple/30 bg-purple/10",
    items: [
      "3D Web Learning Applications",
      "Full-Stack MERN & TypeScript Development",
      "E-Commerce Platforms",
      "IoT & Embedded Systems",
      "Real-Time Web Apps",
    ],
  },
  {
    id: "frameworks",
    label: "Frameworks & Libraries",
    shortLabel: "Frameworks",
    accent: "text-indigo-200 border-indigo-400/30 bg-indigo-400/10",
    items: [
      "React 18/19",
      "Next.js 16",
      "Vite 5/7",
      "Three.js",
      "@react-three/fiber",
      "@react-three/drei",
      "three-globe",
      "Framer Motion",
      "Node.js",
      "Express.js (v4/v5)",
      "Socket.IO",
      "OpenAI API",
      "JWT",
      "Axios",
      "Recharts",
      "Web Audio API",
    ],
  },
  {
    id: "languages",
    label: "Programming Languages",
    shortLabel: "Languages",
    accent: "text-sky-300 border-sky-400/30 bg-sky-400/10",
    items: ["C", "C++", "Java", "Python", "JavaScript", "PHP", "SQL", "HTML", "CSS"],
  },
  {
    id: "iot",
    label: "IoT & Hardware",
    shortLabel: "IoT / Hardware",
    accent: "text-emerald-300 border-emerald-400/30 bg-emerald-400/10",
    items: [
      "ESP32 Dev Board (Wi-Fi MCU)",
      "Tactile Push Buttons (GPIO 4 & 19, INPUT_PULLUP)",
      "Red/Green LEDs (GPIO 2 & 18) with Resistors",
      "2-Channel Active-LOW Relay Module (GPIO 5)",
      "Audible Buzzer",
      "Breadboard & Jumpers",
    ],
  },
  {
    id: "tools",
    label: "Tools & Databases",
    shortLabel: "Tools & DBs",
    accent: "text-amber-200 border-amber-400/30 bg-amber-400/10",
    items: [
      "MongoDB",
      "PostgreSQL",
      "MongoDB Compass",
      "OpenAPI/Orval",
      "Git",
      "GitHub",
      "GitHub Pages",
      "VS Code",
      "Arduino IDE",
      "npm",
      "Nodemon",
      "Microsoft Edge DevTools",
    ],
  },
];

export const engineeringHighlights = [
  {
    quote:
      "18 interactive chemistry experiments, 64 Safety Data Sheets, 60 apparatus guides, an interactive 118-element Periodic Table modal, 12 backend-graded quizzes, and real-time Socket.IO classroom chat with REST polling fallback.",
    name: "3D Chemistry Lab (3DChem)",
    title: "React 18 • Three.js • Express.js • MongoDB (12 models)",
  },
  {
    quote:
      "Fail-safe ESP32 physical alert unit where GPIO 4/19 INPUT_PULLUP controls and 500 ms Active-LOW relay pulses run independently of Wi-Fi, paired with a PROGMEM 4-view dashboard, 1 s /status polling, and 880 Hz Web Audio alerts.",
    name: "IoT-Based Nursing Call Bell System",
    title: "ESP32 • Arduino C/C++ • Verified across 7 hardware sync tests",
  },
  {
    quote:
      "Full-stack pnpm monorepo with OpenAPI/Orval codegen, 9 PostgreSQL Drizzle ORM schema modules, 11 Express 5 REST route modules, 38 seeded products, an OpenAI gpt-4o-mini shopping assistant, and a zero-backend GitHub Pages demo mode.",
    name: "PRIME CLOTHES — ECommerce Hub",
    title: "TypeScript (97.3%) • React 19 • PostgreSQL • OpenAI",
  },
  {
    quote:
      "Awarded First Rank at the SSIP Innovative Idea / Project Exhibition (New Palanpur for New India 3.0, 9 April 2025) for presenting an AI Expense Tracker concept in the Information Technology category.",
    name: "First Rank — SSIP Cell, GP Palanpur",
    title: "Achievement • Information Technology Category",
  },
  {
    quote:
      "Completed IBM SkillsBuild – AI, Data Science and Agentic Systems under GTU 2-Week SBTP 2026 (From User to Builder, BharatCares/CSRBOX), building foundations in practical AI and agentic engineering.",
    name: "IBM SkillsBuild Certification",
    title: "GTU 2-Week SBTP 2026 • Completion Certificate",
  },
] as const;

export const credentials = [
  {
    id: 1,
    badge: "Education",
    title: "Diploma in IT Engineering",
    desc: "Government Polytechnic Palanpur, Gujarat • 5th Semester (Academic Year 2026–2027) • 6.50 CGPA.",
    className: "md:col-span-2",
    thumbnail: "/exp1.svg",
    duration: 12000,
  },
  {
    id: 2,
    badge: "Achievement • 9 April 2025",
    title: "First Rank – SSIP Exhibition",
    desc: "New Palanpur for New India 3.0, SSIP Cell, GP Palanpur. Presented an AI Expense Tracker concept (IT category).",
    className: "md:col-span-2",
    thumbnail: "/exp2.svg",
    duration: 14500,
  },
  {
    id: 3,
    badge: "Certification • 2026",
    title: "IBM SkillsBuild – GTU SBTP",
    desc: "AI, Data Science and Agentic Systems (From User to Builder, BharatCares/CSRBOX) — Completion Certificate.",
    className: "md:col-span-2",
    thumbnail: "/exp3.svg",
    duration: 13000,
  },
  {
    id: 4,
    badge: "Engineering Focus",
    title: "Full-Stack, 3D Web & IoT",
    desc: "Hands-on across MERN & TypeScript monorepos, Three.js virtual labs, OpenAI integrations, and ESP32 embedded firmware.",
    className: "md:col-span-2",
    thumbnail: "/exp4.svg",
    duration: 16000,
  },
] as const;

export const approachPhases = [
  {
    phase: "Phase 1",
    title: "Architecture & Planning",
    description:
      "Map user goals into clean system blueprints: Mongoose or PostgreSQL/Drizzle schemas, OpenAPI/Zod contracts, component hierarchies, or ESP32 GPIO pinouts and fail-safe state machines.",
    containerClassName: "bg-emerald-900",
    animationSpeed: 5.1,
    colors: undefined as number[][] | undefined,
    dotSize: undefined as number | undefined,
  },
  {
    phase: "Phase 2",
    title: "Full-Stack, 3D & Firmware Build",
    description:
      "Ship cohesive interfaces with React 18/19, Next.js 16, Three.js/@react-three/fiber, and Framer Motion, backed by Express APIs, Socket.IO/OpenAI features, or non-blocking Arduino C/C++ firmware.",
    containerClassName: "bg-black",
    animationSpeed: 3,
    colors: [
      [236, 72, 153],
      [232, 121, 249],
    ] as number[][],
    dotSize: 2,
  },
  {
    phase: "Phase 3",
    title: "Verification & Deployment",
    description:
      "Verify end-to-end reliability across hardware/GPIO/relay sync tests, rate limiting, audit logging, and zero-backend demo fallbacks before deploying to Vercel or GitHub Pages.",
    containerClassName: "bg-sky-600",
    animationSpeed: 3,
    colors: [[125, 211, 252]] as number[][],
    dotSize: undefined as number | undefined,
  },
] as const;

export const techStack = {
  stack1: ["React 18/19", "Next.js 16", "TypeScript"],
  stack2: ["Three.js", "PostgreSQL", "ESP32 / IoT"],
} as const;
