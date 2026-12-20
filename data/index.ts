export const navItems = [
  { name: "About", link: "#about" },
  { name: "Projects", link: "#projects" },
  { name: "Skills", link: "#skills" },
  { name: "Credentials", link: "#credentials" },
  { name: "Contact", link: "#contact" },
] as const;

export const heroStats = [
  { value: "18+", label: "3D Lab Experiments" },
  { value: "64", label: "Chemical SDS Profiles" },
  { value: "7/7", label: "ESP32 Hardware Tests" },
  { value: "1st", label: "SSIP Rank (2025)" },
] as const;

export const gridItems = [
  {
    id: 1,
    title:
      "Building reliable full-stack, 3D web, and ESP32 IoT systems that solve real problems",
    description: "Professional Summary",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full h-full object-cover opacity-55",
    titleClassName: "justify-end",
    img: "/b1.svg",
    spareImg: "",
  },
  {
    id: 2,
    title: "Open to collaborate worldwide",
    description: "Palanpur, Gujarat • IST",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "Core tech stack",
    description: "Web, 3D & Embedded",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title: "Diploma in IT Engineering • 5th Sem",
    description: "Gov. Polytechnic Palanpur • 6.50 CGPA",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/grid.svg",
    spareImg: "/b4.svg",
  },
  {
    id: 5,
    title: "First Rank at SSIP 2025 & IBM SkillsBuild 2026 certified",
    description: "Recent Milestones",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60 opacity-50",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/b5.svg",
    spareImg: "/grid.svg",
  },
  {
    id: 6,
    title: "Want to connect for internships or projects?",
    description: "Get in Touch",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-64 text-center",
    img: "",
    spareImg: "",
  },
] as const;

export const techStack = {
  stack1: ["React 18", "Three.js", "Node.js"],
  stack2: ["MongoDB", "ESP32", "Socket.IO"],
} as const;

export type ProjectSpec = {
  label: string;
  value: string;
};

export type ProjectItem = {
  id: number;
  title: string;
  shortTitle: string;
  badge: string;
  des: string;
  img: string;
  sourceCode?: string;
  techKeys: string[];
  techTags: string[];
  highlights: string[];
  specs?: ProjectSpec[];
  metrics: ProjectSpec[];
  category: string;
  timeframe?: string;
};

export const projects: ProjectItem[] = [
  {
    id: 1,
    title: "3D Chemistry Lab (3DChem)",
    shortTitle: "3DChem",
    badge: "Full-Stack 3D Web",
    category: "Academic Project",
    des: "Interactive browser-based 3D virtual chemistry laboratory for acid-base titrations, pH testing, precipitation, and gas evolution with live classroom chat and role-based portals.",
    img: "/project-3dchem.jpg",
    sourceCode: "https://github.com/ZalaAnas01/3D-chemistry-lab",
    techKeys: ["react", "vite", "three", "node", "express", "mongo", "socketio"],
    techTags: [
      "React 18 & Vite",
      "Three.js",
      "@react-three/fiber",
      "@react-three/drei",
      "Node.js",
      "Express.js",
      "Multer",
      "MongoDB & Mongoose",
      "Socket.IO",
      "JWT & bcryptjs",
      "Axios",
      "Recharts",
      "Helmet & Rate Limit",
      "Vercel",
    ],
    highlights: [
      "Built a full-stack 3D virtual chemistry laboratory web platform enabling students to perform volumetric acid-base titrations, pH testing, precipitation, and gas evolution experiments interactively in the browser.",
      "Developed 3D interactive laboratory equipment — beakers, conical flasks, burette stand, Bunsen burner, digital pH meter, magnetic stirrer, digital scale, and fume hood — with orbit camera presets and live reaction animations (color transitions, bubbling, steam, and precipitates).",
      "Implemented 18 practical experiments, a 64-chemical Safety Data Sheet (SDS) catalog, 60 apparatus guides, an interactive Periodic Table modal, 12 backend-graded quizzes, practical report journals, real-time classroom chat, and Student/Teacher/Admin portals.",
      "Engineered REST APIs with Helmet, CORS, rate limiting, and Multer uploads backed by 12 Mongoose data models, Socket.IO real-time chat with REST polling fallback, and JWT/bcryptjs role-based authentication.",
    ],
    metrics: [
      { label: "UI Views", value: "18 Views" },
      { label: "Experiments", value: "18 Practicals" },
      { label: "SDS Catalog", value: "64 Chemicals" },
      { label: "Apparatus", value: "60 Guides" },
      { label: "Quizzes", value: "12 Graded" },
      { label: "Data Models", value: "12 Schemas" },
    ],
  },
  {
    id: 2,
    title: "IoT-Based Nursing Call Bell System",
    shortTitle: "Nursing Call Bell",
    badge: "ESP32 Hardware + Web",
    category: "Academic Project",
    des: "Wi-Fi ESP32 patient alert unit (Bed 01, Ward A - Room 101) with fail-safe physical alarms, Active-LOW relay buzzer control, and an embedded 4-view Nurse Station dashboard.",
    img: "/project-nursing-bell.jpg",
    sourceCode: "https://github.com/ZalaAnas01/nursing-call-bell",
    techKeys: ["esp32", "arduino", "cpp", "html", "css", "js"],
    techTags: [
      "ESP32 Dev Board",
      "Arduino C/C++",
      "WiFi.h & WebServer.h",
      "PROGMEM Flash",
      "Non-blocking millis()",
      "INPUT_PULLUP",
      "2-Ch Active-LOW Relay",
      "Web Audio API (880 Hz)",
      "HTTP / JSON Endpoints",
      "HTML5, CSS3 & Vanilla JS",
    ],
    highlights: [
      "Built a Wi-Fi ESP32 patient alert unit (Bed 01, Ward A - Room 101) replacing basic wired buzzers with trackable bedside-to-station digital alerts; physical hardware alarms operate independently so Wi-Fi outages never silence a call.",
      "Call (GPIO 4) and Reset (GPIO 19) buttons use internal INPUT_PULLUP resistors to prevent floating signals (pressing pulls LOW). Pressing Call turns OFF the standby Green LED (GPIO 18), turns ON the alert Red LED (GPIO 2), and triggers a 2-channel Active-LOW relay (GPIO 5) pulsing the buzzer every 500 ms.",
      "Pressing Reset clears the relay immediately and illuminates the Green LED for 3 seconds to confirm acknowledgement.",
      "Engineered non-blocking Arduino C/C++ firmware (millis() timers, WiFi.setSleep(false)) hosting a 4-view Nurse Station dashboard (Dashboard, Live Alerts, Call History, Device Logs) from ESP32 PROGMEM flash with /status JSON polling (1 s), /logs timestamped history (3 s, 2,500-char buffer), MM:SS duration timer, and 880 Hz Web Audio API alerts.",
    ],
    specs: [
      { label: "Call Button", value: "GPIO 4 (INPUT_PULLUP, active LOW)" },
      { label: "Reset Button", value: "GPIO 19 (INPUT_PULLUP, 3 s green confirm)" },
      { label: "Alert Red LED", value: "GPIO 2 (with current-limiting resistor)" },
      { label: "Standby Green LED", value: "GPIO 18 (ON in standby, OFF in alert)" },
      { label: "Relay & Buzzer", value: "GPIO 5 (2-ch Active-LOW, 500 ms pulse)" },
      { label: "Embedded API", value: "/ (PROGMEM UI), /status (1 s), /logs (3 s)" },
    ],
    metrics: [
      { label: "Dashboard", value: "4 Views" },
      { label: "Status Poll", value: "1 s JSON" },
      { label: "Log Buffer", value: "2,500 chars" },
      { label: "Audio Alert", value: "880 Hz Tone" },
      { label: "Buzzer Pulse", value: "500 ms" },
      { label: "Verification", value: "7/7 Tests" },
    ],
  },
  {
    id: 3,
    title: "AI Expense Tracker",
    shortTitle: "AI Expense Tracker",
    badge: "1st Rank • SSIP 2025",
    category: "Award-Winning Concept",
    timeframe: "9 April 2025",
    des: "Award-winning concept presented at the SSIP Innovative Idea / Project Exhibition (New Palanpur for New India 3.0), securing First Rank in the Information Technology category.",
    img: "/project-ai-expense.jpg",
    techKeys: ["ai", "analytics", "react", "node"],
    techTags: [
      "AI Concept Design",
      "SSIP Cell",
      "Information Technology",
      "Government Polytechnic Palanpur",
      "Expense Insights",
    ],
    highlights: [
      "Presented the AI Expense Tracker concept in the Information Technology category at New Palanpur for New India 3.0.",
      "Organized by the SSIP Cell, Government Polytechnic Palanpur on 9 April 2025.",
      "Awarded First Rank among innovative idea and project exhibition entries.",
    ],
    metrics: [
      { label: "Award", value: "First Rank" },
      { label: "Event", value: "SSIP 3.0" },
      { label: "Category", value: "Info. Tech." },
      { label: "Date", value: "9 Apr 2025" },
    ],
  },
];

export const highlightCards = [
  {
    quote:
      "Built 3DChem with 18 practical experiments, a 64-chemical Safety Data Sheet (SDS) catalog, 60 apparatus guides, an interactive Periodic Table, and 12 backend-graded quizzes across Student, Teacher, and Admin portals.",
    name: "3D Chemistry Lab (3DChem)",
    title: "React 18 • Three.js • MERN • Socket.IO",
    tag: "Full-Stack 3D",
  },
  {
    quote:
      "Engineered fail-safe ESP32 patient alerting for Bed 01, Ward A - Room 101. Tactile hardware alarms pulse an external buzzer at 500 ms via a 2-channel Active-LOW relay so Wi-Fi outages never silence a call.",
    name: "IoT Nursing Call Bell System",
    title: "GPIO 4, 19, 2, 18 & 5 • INPUT_PULLUP",
    tag: "Hardware Safety",
  },
  {
    quote:
      "Hosted a 4-view Nurse Station dashboard directly from ESP32 PROGMEM flash using non-blocking millis() timers and WiFi.setSleep(false), polling /status every 1 s and /logs every 3 s with 880 Hz Web Audio alerts.",
    name: "Embedded Web Firmware",
    title: "Verified Across 7 Hardware & Live Sync Tests",
    tag: "ESP32 Firmware",
  },
  {
    quote:
      "Presented an AI Expense Tracker concept in the Information Technology category at the SSIP Innovative Idea / Project Exhibition (New Palanpur for New India 3.0) and won First Rank.",
    name: "First Rank — SSIP Exhibition",
    title: "Government Polytechnic Palanpur • 9 April 2025",
    tag: "Achievement",
  },
  {
    quote:
      "Completed the GTU 2-Week SBTP 2026 training program on AI, Data Science and Agentic Systems (From User to Builder), delivered through BharatCares / CSRBOX.",
    name: "IBM SkillsBuild Certification",
    title: "AI, Data Science & Agentic Systems • 2026",
    tag: "Certification",
  },
] as const;

export const platformStrip = [
  { key: "react", label: "React 18" },
  { key: "three", label: "Three.js" },
  { key: "node", label: "Node.js" },
  { key: "mongo", label: "MongoDB" },
  { key: "socketio", label: "Socket.IO" },
  { key: "esp32", label: "ESP32" },
  { key: "arduino", label: "Arduino C/C++" },
  { key: "vercel", label: "Vercel" },
] as const;

export const skillCategories = [
  {
    id: "interests",
    title: "Areas of Interest",
    subtitle: "What I love building",
    accent: "from-purple/20 to-indigo-500/10",
    items: [
      "3D Web Learning Applications",
      "Full-Stack MERN Development",
      "IoT & Embedded Systems",
      "Real-Time Web Apps",
    ],
  },
  {
    id: "development",
    title: "Programming & Development",
    subtitle: "Frontend, backend & APIs",
    accent: "from-sky-500/20 to-purple/10",
    items: [
      "JavaScript (ES6+)",
      "React 18",
      "Three.js",
      "@react-three/fiber",
      "@react-three/drei",
      "Node.js",
      "Express.js",
      "HTML5",
      "CSS3",
      "Arduino C/C++",
      "REST APIs",
      "Socket.IO",
      "Web Audio API",
      "JWT",
      "Axios",
      "Recharts",
    ],
  },
  {
    id: "hardware",
    title: "IoT & Hardware",
    subtitle: "Microcontrollers & circuits",
    accent: "from-emerald-500/20 to-cyan-500/10",
    items: [
      "ESP32 Dev Board (Wi-Fi MCU)",
      "Tactile Push Buttons (GPIO 4 & 19, INPUT_PULLUP)",
      "Red / Green LEDs (GPIO 2 & 18) + Resistors",
      "2-Channel Active-LOW Relay Module (GPIO 5)",
      "Audible Buzzer",
      "Breadboard & Jumpers",
    ],
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    subtitle: "Workflow & deployment",
    accent: "from-violet-500/20 to-fuchsia-500/10",
    items: [
      "MongoDB",
      "Mongoose",
      "MongoDB Compass",
      "Vite",
      "Git",
      "GitHub",
      "GitHub CLI (gh)",
      "VS Code",
      "Arduino IDE",
      "Node.js & npm",
      "Nodemon",
      "Microsoft Edge DevTools",
      "Vercel",
    ],
  },
] as const;

export const credentials = [
  {
    id: 1,
    badge: "Education",
    title: "Diploma in Information Technology Engineering",
    meta: "Government Polytechnic Palanpur, Gujarat • 5th Semester (2026–2027)",
    desc: "Building strong foundations across software development, databases, networking, and embedded systems. Current academic standing: 6.50 CGPA.",
    duration: 12000,
    thumbnail: "/exp1.svg",
  },
  {
    id: 2,
    badge: "First Rank Award",
    title: "SSIP Innovative Idea / Project Exhibition",
    meta: "New Palanpur for New India 3.0 • 9 April 2025",
    desc: "Presented an AI Expense Tracker concept in the Information Technology category at the SSIP Cell, Government Polytechnic Palanpur and received First Rank.",
    duration: 15000,
    thumbnail: "/exp2.svg",
  },
  {
    id: 3,
    badge: "Certification",
    title: "IBM SkillsBuild — AI, Data Science & Agentic Systems",
    meta: "GTU 2-Week SBTP 2026 • BharatCares / CSRBOX",
    desc: "Earned Completion Certificate under the \"From User to Builder\" program exploring applied AI, data science fundamentals, and agentic workflows.",
    duration: 13500,
    thumbnail: "/exp3.svg",
  },
  {
    id: 4,
    badge: "Hands-On Engineering",
    title: "Full-Stack 3D Web & ESP32 Prototyping",
    meta: "Open-Source Repositories on GitHub (@ZalaAnas01)",
    desc: "Shipped end-to-end projects combining Three.js, Express/MongoDB security, Socket.IO real-time messaging, and non-blocking ESP32 hardware firmware verified across 7 tests.",
    duration: 16500,
    thumbnail: "/exp4.svg",
  },
] as const;

export const socialMedia = [
  {
    name: "GitHub",
    img: "/git.svg",
    link: "https://github.com/ZalaAnas01",
  },
] as const;
