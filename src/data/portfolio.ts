export type SkillCategory =
  | "Programming"
  | "Frontend"
  | "Backend"
  | "Databases"
  | "Computer Science";

export type SkillIconKey =
  | "python"
  | "javascript"
  | "react"
  | "express"
  | "mysql"
  | "mongodb"
  | "dsa";

export type ProjectFilterCategory =
  | "All Projects"
  | "Full Stack"
  | "Frontend"
  | "Backend"
  | "Python";

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  icon: SkillIconKey;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  extendedOverview?: string;
  problemStatement?: string;
  solution?: string;
  architectureDiagram?: string | null;
  screenshotUrl?: string | null;
  screenshots?: string[];
  technologies?: string[];
  filterCategories?: Exclude<ProjectFilterCategory, "All Projects">[];
  features?: string[];
  githubUrl?: string;
  liveUrl?: string;
  mockupType: "erp-dashboard" | "aurix-futuristic" | "expense-devices";
  gradientTheme: "amber-cream" | "smoky-espresso" | "peach-gold";
}

export interface ContactLinks {
  email?: string;
  linkedin?: string;
  github?: string;
  resume?: string;
}

export interface NavItem {
  id: string;
  label: string;
}

export interface PortfolioConfig {
  identity: {
    monogram: string;
    wordmark: string;
    fullName: string;
    professionalTitle: string;
    education: string;
    heroBadge: string;
    heroIntro: string;
    portraitUrl: string | null;
    portraitAlt: string;
  };
  navigation: NavItem[];
  about: {
    label: string;
    headingTop: string;
    headingAccent: string;
    bio: string;
    details: Array<{ label: string; value: string }>;
  };
  skills: {
    label: string;
    headingTop: string;
    headingBottom: string;
    subtitle: string;
    items: SkillItem[];
  };
  projects: {
    label: string;
    headingTop: string;
    headingBottom: string;
    subtitle: string;
    items: ProjectItem[];
  };
  contact: {
    label: string;
    headingLine1: string;
    headingLine2: string;
    headingAccent: string;
    supportingText: string;
    email: string;
    phone: string;
    phoneHref: string;
    location: string;
    formHeading: string;
    formSubheading: string;
    links: ContactLinks;
  };
}

export const portfolioData: PortfolioConfig = {
  identity: {
    monogram: "DP",
    wordmark: "Debasish",
    fullName: "Debasish Pradhan",
    professionalTitle: "Software Developer",
    education: "Final-year B.Tech Computer Science Engineering student.",
    heroBadge: "FINAL-YEAR CSE STUDENT",
    heroIntro:
      "I'm a software developer who enjoys building web applications, designing backend systems and solving real-world problems.",
    portraitUrl: "/images/profile.jpg",
    portraitAlt: "Portrait of Debasish Pradhan",
  },
  navigation: [
    { id: "hero", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" },
  ],
  about: {
    label: "02 — ABOUT ME",
    headingTop: "Curious by nature.",
    headingAccent: "Developer by choice.",
    bio: "I'm Debasish Pradhan, a final-year Computer Science Engineering student based in Bhubaneswar. I enjoy building web applications and understanding how different parts of a system work together. I'm particularly interested in backend development, databases and problem-solving.",
    details: [
      { label: "Education", value: "B.Tech CSE · Final Year" },
      { label: "Location", value: "Bhubaneswar, Odisha" },
      { label: "Focus", value: "Backend, Databases & Problem-Solving" },
    ],
  },
  skills: {
    label: "03 — SKILLS",
    headingTop: "Core tools",
    headingBottom: "I work with.",
    subtitle:
      "Languages, frameworks, and databases I use across software projects and problem-solving.",
    items: [
      {
        id: "python",
        name: "Python",
        category: "Programming",
        icon: "python",
      },
      {
        id: "javascript",
        name: "JavaScript",
        category: "Programming",
        icon: "javascript",
      },
      {
        id: "react",
        name: "React.js",
        category: "Frontend",
        icon: "react",
      },
      {
        id: "express",
        name: "Express.js",
        category: "Backend",
        icon: "express",
      },
      {
        id: "mysql",
        name: "MySQL",
        category: "Databases",
        icon: "mysql",
      },
      {
        id: "mongodb",
        name: "MongoDB",
        category: "Databases",
        icon: "mongodb",
      },
      {
        id: "dsa",
        name: "Data Structures and Algorithms",
        category: "Computer Science",
        icon: "dsa",
      },
    ],
  },
  projects: {
    label: "04 — PROJECTS",
    headingTop: "Selected",
    headingBottom: "works.",
    subtitle:
      "Scroll through each project to explore its interface, repository, and architecture.",
    items: [
      {
        id: "erp-system",
        number: "01",
        title: "ERP System",
        category: "Full Stack · MERN",
        description:
          "Campus ERP college student management system with modules for attendance, timetables, examination marksheets, fee management, and grievance tickets.",
        extendedOverview:
          "Built on a separated MERN backend and Vite React frontend architecture with dedicated module views for student academics, fee tracking, and grievance workflows.",
        problemStatement: "",
        solution: "",
        architectureDiagram: null,
        screenshotUrl: null,
        screenshots: [],
        technologies: [
          "React.js",
          "Express.js",
          "MongoDB",
          "Node.js",
          "Tailwind CSS",
        ],
        filterCategories: ["Full Stack", "Frontend", "Backend"],
        features: [
          "Student attendance tracking gauges and class timetable views",
          "Examination marksheets and proctor information modules",
          "Fee due tracking and grievance ticket management",
        ],
        githubUrl: "https://github.com/Debasishpradhan18/ERP-SYSTEM",
        liveUrl: "/demo/erp-system",
        mockupType: "erp-dashboard",
        gradientTheme: "amber-cream",
      },
      {
        id: "aurix",
        number: "02",
        title: "Aurix",
        category: "Desktop AI Agent · Python",
        description:
          "Voice-first Windows desktop agent powered by the Gemini Live API, multimodal vision, Windows UI Automation, Playwright browser control, and a PySide6 QML interface.",
        extendedOverview:
          "Combines real-time audio capture, wake-word standby, SQLite FTS5 persistent memory, autonomous task planning/verification, and bounded error recovery.",
        problemStatement: "",
        solution: "",
        architectureDiagram: null,
        screenshotUrl: null,
        screenshots: [],
        technologies: [
          "Python",
          "PySide6 / QML",
          "Gemini API",
          "Playwright",
          "SQLite",
        ],
        filterCategories: ["Python"],
        features: [
          "Real-time voice and text control via Gemini Live API",
          "Windows UI Automation, Playwright browser automation, and document tooling",
          "Persistent SQLite + FTS5 memory and self-correcting execution workflows",
        ],
        githubUrl: "https://github.com/Debasishpradhan18/AURIX",
        liveUrl: "/demo/aurix",
        mockupType: "aurix-futuristic",
        gradientTheme: "smoky-espresso",
      },
      {
        id: "smart-expense-tracker",
        number: "03",
        title: "Smart Expense Tracker",
        category: "Full Stack · AI Insights",
        description:
          "Full-stack personal finance web application with Recharts analytics, Express.js backend APIs, and Firebase Firestore & authentication.",
        extendedOverview:
          "Pairs a React.js, Tailwind CSS, and Recharts frontend with a Node.js and Express.js backend integrated with Firebase Auth and Cloud Firestore.",
        problemStatement: "",
        solution: "",
        architectureDiagram: null,
        screenshotUrl: "/images/expense-tracker.png",
        screenshots: ["/images/expense-tracker.png"],
        technologies: [
          "React.js",
          "Express.js",
          "Node.js",
          "Firebase",
          "Tailwind CSS",
        ],
        filterCategories: ["Full Stack", "Frontend", "Backend"],
        features: [
          "Interactive spending analytics and charts powered by Recharts",
          "Firebase Authentication (Email/Password & Google sign-in) and Firestore storage",
          "Express.js REST backend deployed alongside a Vercel frontend",
        ],
        githubUrl:
          "https://github.com/Debasishpradhan18/ExpenseTrackerWithAi",
        liveUrl: "https://expense-tracker-with-ai-six.vercel.app",
        mockupType: "expense-devices",
        gradientTheme: "peach-gold",
      },
    ],
  },
  contact: {
    label: "05 — CONTACT",
    headingLine1: "Let's build",
    headingLine2: "something",
    headingAccent: "together.",
    supportingText:
      "Have a project in mind, an exciting opportunity, or just want to say hello? I'm always happy to connect and explore new possibilities.",
    email: "debasishpradhan826@gmail.com",
    phone: "+91 9692710803",
    phoneHref: "tel:+919692710803",
    location: "Bhubaneswar, Odisha, India",
    formHeading: "Send me a message.",
    formSubheading: "Let's turn your ideas into something meaningful.",
    links: {
      email: "debasishpradhan826@gmail.com",
      linkedin: "https://www.linkedin.com/in/debasish-pradhan-a142b2329/",
      github: "https://github.com/Debasishpradhan18",
      resume: "",
    },
  },
};
