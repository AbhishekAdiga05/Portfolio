export const personalInfo = {
  firstName: "Abhishek",
  lastName: "Adiga",
  role: "Full-Stack Developer & AI Tools Enthusiast",
  profilePhoto: "/images/profile.png",
  openToWork: true,
  availabilityDate: "2027",
};

export const aboutInfo = {
  intro:
    "I'm Abhishek Adiga, an Information Science Engineering student and self-taught developer passionate about building practical, user-focused applications. I work primarily with React, Next.js, TypeScript, and Node.js to develop modern full-stack solutions. Beyond web development, I'm exploring AI and Large Language Models (LLMs), experimenting with ways to bring intelligent features into real-world applications. I enjoy learning new technologies, solving problems, and turning ideas into working products.",
  secondary: "",
  degree: "B.Tech in Information Science & Engineering",
  university: "Sahyadri College of Engineering and Management",
  graduationYear: "2023 - 2027",
  CGPA: "8.0 / 10.0",
  location: "Udupi, Karnataka, India",
  locationDetail: "Open to internships & entry-level roles",
  yearsExperience: "2+ Years Building",
  experienceDetail: "Projects · DSA · AI Integration",
  interests: [
    "Full-Stack Development",
    "Low level System Design",
    "AI Tools & Integration",
    "Data Structures & Algorithms",
    "Open Source",
    "Problem Solving",
  ],
};

export const experiences = [
  {
    role: "Full Stack Developer",
    org: "Innovex Student Developer Community",
    duration: "Aug 2025 - Present",
   bullets: [
  "Built and worked on real world web applications for community and client projects using React, Next.js, TypeScript, and Firebase.",
  "Contributed to the Tandoor Hotel website by developing key sections and helping with performance improvements and production deployment.",
  "Worked on the Sahyadri College Placement Portal, including the Placement Coordinator module, authentication, and branch-based access control.",
  "Collaborated with a 10+ member development team, using Git for code reviews, feature updates, and team development.",
],
  },
 {
  role: "Open Source Contributor & Google Cloud Arcade",
  org: "FitMart · Google Cloud",
  duration: "OCT 2025 - MAR 2026",
  bullets: [
    "Contributed to FitMart by improving product and cart pages, fixing UI issues, and making the experience more responsive.",
    "Fixed small bugs related to styling, form validation, and page functionality based on issues raised by the community.",
    "Worked with maintainers through pull requests and code reviews while following the project's existing code structure.",
    "Completed hands on Google Cloud Arcade labs covering cloud, AI, and data technologies.",
    "Earned multiple skill badges and milestones, along with Google Cloud Arcade swags through the program.",
  ],
},
];

export const skillCategories = [
  {
    label: "Languages",
    skills: ["Java", "Python", "JavaScript", "TypeScript", "C++"],
  },
  {
    label: "Frontend",
    skills: ["React", "Next.js", "Tailwind CSS", "Framer Motion"],
  },
  {
    label: "Backend",
    skills: ["Node.js", "Express.js", "FastAPI", "PostgreSQL", "MongoDB"],
  },
  {
    label: "AI & DevOps",
    skills: ["LangChain", "Hugging Face", "Docker", "AWS", "Git", "Postman"],
  },
];

export const featuredProjects = [
  {
  title: "StemNet",
  subtitle: "Stem Cell Donor Matching & Healthcare Management Platform",
  description:
    "A full-stack healthcare platform for donor-patient matching, medical record management, transplant coordination, and an AI-powered assistant using RAG.",
  image: "/images/stemnet.png",
  category: "Full-Stack & AI",
  tags: [
    "Next.js",
    "React",
    "Node.js",
    "PostgreSQL",
    "RAG",
    "Gemini AI",
    "Docker",
  ],
  github: "https://github.com/Vijeth-Kumar-18/StemNet.git",
  live: "https://stemnet.vercel.app/",
  number: "01",
},
  {
  title: "NexPrice",
  subtitle: "Product Price Tracking & Market Intelligence Platform",
  description:
  "Tracks product prices across multiple stores and shows price history, deal alerts, and market trends.",
  image: "/images/nexprice.webp",
  category: "Full-Stack",
  tags: [
    "Next.js",
    "Supabase",
    "PostgreSQL",
    "Firecrawl",
    "Recharts",
    "Tailwind CSS",
  ],
  github: "https://github.com/AbhishekAdiga05/NexPrice",
  live: "https://getnexprice.vercel.app/",
  number: "03",
},
  {
    title: "Aither",
    subtitle: "AI-Powered Multi-Model Chat Platform",
    description:
      "A chat interface that connects to over 100 language models with real-time streaming, GitHub login, and conversation history.",
    image: "/images/Aither.png",
    category: "AI",
    tags: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Hugging Face",
      "Tailwind CSS",
    ],
    github: "https://github.com/AbhishekAdiga05/NeonChat",
    live: "https://aither-chat.vercel.app/",
    number: "02",
  },
  {
    title: "CodeForge",
    subtitle: "Full-Stack DSA Practice Platform",
    description:
      "A coding practice platform where you can solve problems, run code online, and track your progress over time.",
    image: "/images/codeforge.webp",
    category: "Full-Stack",
    tags: [
      "Next.js",
      "React",
      "Prisma",
      "PostgreSQL",
      "Judge0 API",
      "Clerk",
    ],
    github: "https://github.com/AbhishekAdiga05/CodeForge",
    live: "https://codeforge-neon.vercel.app/",
    number: "02",
  },
  
];

export const otherProjects = [
  {
    title: "SafeCast",
    subtitle: "Cybersecure E-Voting System",
    description:
      "An encrypted e-voting system with threat detection, DDoS protection, and real-time monitoring.",
    image: "/images/safecast.webp",
    category: "Full-Stack",
    tags: [
      "MERN",
      "Cybersecurity",
      "IoT",
      "Docker",
      "Networking",
    ],
    github: "https://github.com/AbhishekAdiga05/SafeCast",
    live: "https://safecasts.netlify.app",
    number: "04",
  },
  {
  title: "ChatVerse",
  subtitle: "Real-Time Messaging Platform",
  description:
    "Real-time messaging app with authentication, online status indicators, media sharing, and Socket.io-based architecture.",
  image: "/images/chatapp.webp",
  category: "Full-Stack",
  tags: [
    "React",
    "Node.js",
    "MongoDB",
    "Socket.io",
    "JWT",
    "Cloudinary",
    "Zustand",
    "Tailwind CSS",
  ],
  github: "https://github.com/AbhishekAdiga05/ChatVerse",
  live: "https://realtime-chat-app-vulu.onrender.com",
  number: "05",
},
{
  title: "Syncverse",
  subtitle: "AI-Powered Collaborative Code Editor",
  description:
    "A collaborative code editor with real-time sync, AI-assisted code review, whiteboarding, multi-language execution, and built-in chat.",
  image: "/images/syncverse.webp",
  category: "AI",
  tags: [
    "React",
    "Node.js",
    "MongoDB",
    "Socket.io",
    "Yjs",
    "Monaco Editor",
    "OpenRouter",
    "Judge0",
    "tldraw",
    "Clerk",
  ],
  github: "https://github.com/AbhishekAdiga05/SyncVerse.git",
  live: "https://pairverse-hpp9.onrender.com/",
  number: "06",
},
{
  title: "DocPilot",
  subtitle: "AI-Powered Documentation Agent",
  description:
    "Analyzes source code and generates README files, API docs, docstrings, and code walkthroughs across multiple languages.",
  image: "/images/docpilot.png",
  category: "AI",
  tags: [
    "Python",
    "Streamlit",
    "LangChain",
    "Groq",
    "LLaMA 3.3",
    "AST",
    "Generative AI",
  ],
  github: "https://github.com/AbhishekAdiga05/DocPilot.git",
  live: "https://docpilotai.streamlit.app/",
  number: "07",
},
{
  title: "Tandoor Kitchen",
  subtitle: "Premium Restaurant Web Experience",
  description:
    "A restaurant website with categorized menus, photo galleries, customer reviews, and a reservation system.",
  image: "/images/tandoor-kitchen.png",
  category: "Full-Stack",
  tags: [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Framer Motion",
    "REST API",
    "Google Maps API",
    "Vercel",
  ],
  github: "https://github.com/isdc-sahyadri/Tandoor-Website.git",
  live: "https://tandoor-kitchen.vercel.app/",
  number: "08",
},
{
  title: "Cogniva",
  subtitle: "Companion Platform for Elderly Care",
  description:
    "An accessibility-focused companion app that helps elderly users manage daily reminders, brain activities, progress, and voice interactions, while giving caregivers a dedicated dashboard to monitor activity and alerts.",
  image: "/images/cogniva.webp",
  category: "Full-Stack",
  tags: [
    "Next.js",
    "React",
    "TypeScript",
    "PostgreSQL",
    "Prisma",
    "Tailwind CSS",
    "Zod",
    "Web Speech API",
    "PWA",
    "Vercel",
  ],
  github: "https://github.com/AbhishekAdiga05/cogniva",
  live: "https://cogniva-eight.vercel.app/",
  number: "09",
},
];

export const certifications = [
  {
    logo: "https://cdn.simpleicons.org/udemy/ffffff",
    name: "React & Next.js with AI Integration",
    issuer: "Udemy",
    date: "Apr 2026",
  },
  {
    logo: "https://cdn.simpleicons.org/kaggle/ffffff",
    name: "AI Agents: Intensive Vibe Coding Workshop",
    issuer: "Google × Kaggle",
    date: "2026",
  },
  {
    logo: "https://cdn.simpleicons.org/hackerrank/ffffff",
    name: "Problem Solving (Intermediate)",
    issuer: "HackerRank",
    date: "2026",
  },
  {
    logo: "https://cdn.simpleicons.org/postman/ffffff",
    name: "Postman API Fundamentals Student Expert",
    issuer: "Postman",
    date: "Sep 2025",
  },
  {
    logo: "/images/logos/scaler.svg",
    name: "JavaScript Certification",
    issuer: "Scaler",
    date: "Aug 2025",
  },
  {
    logo: "https://cdn.simpleicons.org/codingninjas/ffffff",
    name: "Vibe2Ship Hackathon",
    issuer: "Coding Ninjas",
    date: "2026",
  },
];

export type Achievement = {
  id: string;
  title: string;
  award: string;
  event: string;
  category: string;
  description: string;
  certificateUrl: string;
  date?: string;
};

export const achievements: Achievement[] = [
  {
    id: "anvesh-2026",
    title: "1st Place – ANVESH 2026 Technical Paper Presentation",
    award: "1st Place",
    event: "ANVESH 2026",
    category: "IEEE Activities",
    description:
      "Secured first place in the ANVESH 2026 Technical Paper Presentation competition conducted under IEEE activities, recognizing technical knowledge, research, and presentation skills.",
    certificateUrl: "https://drive.google.com/file/d/1_Ur0htYerHdwxt2QcwKxDknbjpvwOWl6/view?usp=sharing",
    date: "2026",
  },
  {
    id: "techvision",
    title: "2nd Place – TechVision Project Exhibition",
    award: "2nd Place",
    event: "TechVision",
    category: "Department Level",
    description:
      "Secured second place in the department-level TechVision Project Exhibition for presenting an innovative project and demonstrating technical skills.",
    certificateUrl: "https://drive.google.com/file/d/1aIRRMJryDIi9ND5cMZJpXS25lgC8wJa2/view?usp=sharing",
    date: "2026",
  },
];

export const education = [
  {
    logo: "/images/logos/SCEM.jpg",
    degree: "B.Tech in Information Science & Engineering",
    institution: "Sahyadri College of Engineering and Management",
    duration: "2023 - 2027",
    score: "8.0 / 10.0 CGPA",
  },
  {
    logo: "/images/logos/viveka.jpg",
    degree: "Pre-University Course (PCMC)",
    institution: "Viveka Pre-University College, Kota, Udupi",
    duration: "2021-2023",
    score: "95%",
  },
];

export const contactInfo = {
  email: "abhivion.dev@gmail.com",
  github: "https://github.com/AbhishekAdiga05",
  linkedin: "https://www.linkedin.com/in/abhishek-adiga-1a37b232a/",
  linkedinHandle: "/in/abhishek-adiga-1a37b232a",
  leetcode: "#",
  location: "Udupi, Karnataka, India",
  description:
    "Open to collabs, internships, and discussions about full-stack development, AI tools, or tech in general.",
  responseTime: "Usually within 24 hours.",
};

export const resumeLink = "/Resume.pdf";

// Stats shown in the Highlights band under the hero.
// Real, verifiable numbers only — update these if your stats change.
export const highlights = [
  { value: 2, suffix: "+", label: "Years Building" },
  { value: 10, suffix: "+", label: "Projects Shipped" },
  { value: 200, suffix: "+", label: "LeetCode Problems" },
  { value: 6, suffix: "+", label: "Certifications" },
];


