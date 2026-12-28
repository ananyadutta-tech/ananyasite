export const LINKS = {
  email: "ananyadutta80001@gmail.com",
  linkedin: "https://www.linkedin.com/in/ananya-dutta-5942b8423/",
  github: "https://github.com/ananyadutta-tech",
} as const;

export const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "services", label: "Services" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
] as const;

export const TYPED_PHRASES = [
  "Building Intelligent Solutions.",
  "Exploring Artificial Intelligence.",
  "Solving Problems with C++.",
  "Developing Modern Web Applications.",
];

export const ROLES = [
  "Aspiring AI Engineer",
  "C++ Developer",
  "Full-Stack Developer",
  "AIML Enthusiast",
];

export const ABOUT_PARAGRAPHS = [
  "I'm Ananya Dutta, a second-year B.Tech student in Computer Science and Engineering (Artificial Intelligence & Machine Learning) at Brainware University.",
  "I've been exploring programming and coding in C++ for the past four years. My interest in technology goes beyond writing code. I enjoy understanding how intelligent systems work and transforming innovative ideas into practical applications.",
  "My primary interests include Artificial Intelligence, Machine Learning, Data Structures and Algorithms, Backend Development, and Full-Stack Web Development.",
  "My long-term goal is to become an AI Engineer and contribute to developing intelligent technologies that solve real-world problems.",
];

export const ABOUT_FACTS = [
  { icon: "education", label: "Education", value: "B.Tech CSE (AIML)" },
  { icon: "university", label: "University", value: "Brainware University" },
  { icon: "graduation", label: "Graduation", value: "2029" },
  { icon: "experience", label: "Coding Experience", value: "4 Years in C++" },
  { icon: "goal", label: "Career Goal", value: "AI Engineer" },
] as const;

/** experienced = years of practice, project = used in a project, exploring = currently learning */
export type SkillTier = "experienced" | "project" | "exploring";

export const SKILL_GROUPS: {
  icon: "languages" | "frontend" | "backend" | "database" | "ai" | "tools";
  title: string;
  skills: { name: string; tier: SkillTier }[];
}[] = [
  {
    icon: "languages",
    title: "Programming Languages",
    skills: [
      { name: "C++", tier: "experienced" },
      { name: "Python", tier: "project" },
      { name: "JavaScript", tier: "project" },
      { name: "TypeScript", tier: "exploring" },
    ],
  },
  {
    icon: "frontend",
    title: "Frontend Development",
    skills: [
      { name: "HTML5", tier: "project" },
      { name: "CSS3", tier: "project" },
      { name: "React.js", tier: "project" },
      { name: "Next.js", tier: "exploring" },
      { name: "Tailwind CSS", tier: "project" },
    ],
  },
  {
    icon: "backend",
    title: "Backend Development",
    skills: [
      { name: "Python", tier: "project" },
      { name: "FastAPI", tier: "exploring" },
      { name: "REST API Development", tier: "exploring" },
      { name: "Server-side Development", tier: "exploring" },
    ],
  },
  {
    icon: "database",
    title: "Database Technologies",
    skills: [
      { name: "MongoDB Atlas", tier: "exploring" },
      { name: "MySQL", tier: "exploring" },
      { name: "PostgreSQL", tier: "exploring" },
    ],
  },
  {
    icon: "ai",
    title: "AI & Machine Learning",
    skills: [
      { name: "Artificial Intelligence", tier: "project" },
      { name: "Machine Learning", tier: "project" },
      { name: "Computer Vision", tier: "project" },
      { name: "MobileNetV2", tier: "project" },
      { name: "Google Gemini API", tier: "project" },
      { name: "Retrieval-Augmented Generation (RAG)", tier: "exploring" },
    ],
  },
  {
    icon: "tools",
    title: "Developer Tools & Hardware",
    skills: [
      { name: "Git", tier: "project" },
      { name: "GitHub", tier: "project" },
      { name: "Arduino UNO Q", tier: "project" },
      { name: "VS Code", tier: "experienced" },
    ],
  },
];

export type ProjectArt = "axiom" | "study" | "crop" | "memory";

export const PROJECTS: {
  art: ProjectArt;
  name: string;
  category: string;
  description: string[];
  highlights: string[];
}[] = [
  {
    art: "memory",
    name: "MemoryVault AI",
    category: "AI-Powered Memory Care Platform",
    description: [
      "MemoryVault AI is an AI-powered memory care platform designed to help individuals preserve, organize, and reconnect with personal memories.",
      "The platform provides an intelligent digital memory vault with AI-powered memory conversations, a Family Memory Vault, medicine and appointment reminders, and a caregiver dashboard.",
      "Its goal is to combine artificial intelligence with personalized memory management to support individuals experiencing memory difficulties and strengthen family connections.",
    ],
    highlights: [
      "AI Memory Chat",
      "Family Memory Vault",
      "Medicine & Appointment Reminders",
      "Caregiver Dashboard",
      "AI-Powered Memory Management",
    ],
  },
  {
    art: "crop",
    name: "CropDoc AI",
    category: "Artificial Intelligence | Edge AI | Computer Vision",
    description: [
      "CropDoc AI is an AI-powered smart agriculture solution designed to detect potato leaf diseases using computer vision and Edge AI technology.",
      "The system uses MobileNetV2 to identify Early Blight, Late Blight, healthy leaves, and uncertain predictions. Integrated with Arduino UNO Q, it combines machine learning and embedded hardware to provide real-time disease classification with physical feedback through RGB LED indicators.",
      "Developed as part of the Arduino Edge AI Hackathon 2026.",
    ],
    highlights: ["MobileNetV2", "Computer Vision", "Edge AI", "Arduino UNO Q", "Smart Agriculture"],
  },
  {
    art: "axiom",
    name: "AXIOM",
    category: "AI-Powered Web Application",
    description: [
      "AXIOM is an AI-powered interactive web application designed to simplify complex concepts and deliver an engaging digital experience. Built using modern web technologies, it focuses on intelligent functionality, intuitive user interaction, and a clean, responsive interface.",
    ],
    highlights: [
      "AI Integration",
      "Modern Frontend Development",
      "Interactive User Experience",
      "Responsive Web Architecture",
    ],
  },
  {
    art: "study",
    name: "StudyTracker",
    category: "Student Productivity Application",
    description: [
      "StudyTracker is a student productivity and study management web application designed to help students organize their academic activities and improve learning efficiency. It provides a centralized platform to manage daily tasks, track study sessions, monitor productivity, and maintain consistent study routines.",
    ],
    highlights: [
      "Task Management",
      "Study Session Tracking",
      "Productivity Monitoring",
      "User-Friendly Interface",
    ],
  },
];

export const SERVICES = [
  {
    icon: "frontend",
    title: "Frontend Development",
    points: [
      "Responsive website development.",
      "Modern UI implementation.",
      "Interactive web interfaces.",
      "HTML, CSS, JavaScript, React.",
    ],
  },
  {
    icon: "backend",
    title: "Backend Development",
    points: [
      "Server-side application development.",
      "API integration.",
      "Backend logic.",
      "Application architecture.",
    ],
  },
  {
    icon: "database",
    title: "Database Management",
    points: [
      "Database design.",
      "Data organization.",
      "Database integration.",
      "MySQL, PostgreSQL, MongoDB.",
    ],
  },
  {
    icon: "ai",
    title: "AI & Machine Learning",
    points: [
      "AI-powered application development.",
      "AI API integration.",
      "Computer vision applications.",
      "Intelligent automation solutions.",
    ],
  },
] as const;

export const HACKATHONS: {
  icon: "flag" | "campus" | "chip";
  name: string;
  note: string;
  details: { label: string; value: string }[];
  project: string | null;
}[] = [
  {
    icon: "flag",
    name: "Smart India Hackathon 2026",
    note: "Team Quantum Crew",
    details: [
      {
        label: "Problem statement",
        value:
          "SIH26107 — AI-Powered Intelligent Assistant for Indian Standards and BIS Services for Industries and Consumers",
      },
      { label: "Theme", value: "Smart Automation" },
      { label: "Category", value: "Software" },
    ],
    project: "A-NOVA — AI-Powered BIS Intelligence Assistant.",
  },
  {
    icon: "chip",
    name: "Arduino Edge AI Hackathon 2026",
    note: "Built on Arduino UNO Q",
    details: [],
    project: "CropDoc AI — potato leaf disease detection with MobileNetV2 on Arduino UNO Q.",
  },
  {
    icon: "campus",
    name: "Nexathon",
    note: "Brainware University",
    details: [],
    project: null,
  },
];

export const HERO_STATS = [
  { value: "4", label: "Years coding in C++" },
  { value: "4", label: "Featured projects" },
  { value: "3", label: "Hackathons" },
  { value: "2029", label: "Graduating" },
];

export const JOURNEY = [
  "Started exploring programming and C++.",
  "Developed problem-solving and coding experience.",
  "Began pursuing B.Tech CSE (AIML) at Brainware University.",
  "Started exploring AI, Machine Learning, and modern web development.",
  "Participated in hackathons and developed innovative projects.",
  "Current Goal: Becoming a skilled AI Engineer.",
];
