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
  shortLabel: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  /**
   * Optional confirmed fields shown inside the full-screen presentation modal.
   * Empty fields remain hidden until populated.
   */
  extendedOverview?: string;
  problemStatement?: string;
  solution?: string;
  architectureDiagram?: string | null;
  screenshotUrl?: string | null;
  screenshots?: string[];
  technologies?: string[];
  filterCategories?: Exclude<ProjectFilterCategory, "All Projects">[];
  features?: string[];
  /**
   * Proposed conceptual features (rendered inside the concept mockup only until confirmed).
   */
  proposedFeatures?: string[];
  githubUrl?: string;
  liveUrl?: string;
  mockupType: "erp-dashboard" | "aurix-futuristic" | "expense-devices";
  gradientTheme: "amber-cream" | "smoky-espresso" | "peach-gold";
}

export interface JourneyStep {
  id: string;
  stepNumber: string;
  title: string;
  subtitle: string;
  description: string;
  icon: SkillIconKey | "fullstack";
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
    /**
     * Place your cutout portrait at public/images/profile.png and set this to
     * "/images/profile.png". Leave null to show the sculpted DP monogram fallback.
     */
    portraitUrl: string | null;
    portraitAlt: string;
  };
  navigation: NavItem[];
  marquee: {
    rowOne: Array<{ name: string; icon: SkillIconKey }>;
    rowTwo: Array<{ name: string; icon: "mongodb" | "mysql" | "ds" | "algo" }>;
  };
  about: {
    label: string;
    headingTop: string;
    headingAccent: string;
    paragraphs: string[];
    backgroundPanel: {
      title: string;
      items: string[];
    };
    enjoyPanel: {
      title: string;
      items: string[];
    };
  };
  journey: {
    label: string;
    headingTop: string;
    headingAccent: string;
    subtitle: string;
    steps: JourneyStep[];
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
  contrastBanner: {
    headingTop: string;
    headingAccent: string;
    statement: string;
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
      "I'm a software developer passionate about building web applications, solving problems and turning ideas into working software.",
    portraitUrl: null,
    portraitAlt: "Portrait of Debasish Pradhan",
  },
  navigation: [
    { id: "hero", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" },
  ],
  marquee: {
    rowOne: [
      { name: "Python", icon: "python" },
      { name: "JavaScript", icon: "javascript" },
      { name: "React", icon: "react" },
      { name: "Express.js", icon: "express" },
    ],
    rowTwo: [
      { name: "MongoDB", icon: "mongodb" },
      { name: "MySQL", icon: "mysql" },
      { name: "Data Structures", icon: "ds" },
      { name: "Algorithms", icon: "algo" },
    ],
  },
  about: {
    label: "01 — ABOUT ME",
    headingTop: "Curious by nature.",
    headingAccent: "Developer by choice.",
    paragraphs: [
      "I'm Debasish Pradhan, a final-year B.Tech Computer Science Engineering student with a strong interest in software development and problem-solving.",
      "I enjoy working with frontend technologies, backend systems and databases to understand how complete applications come together.",
    ],
    backgroundPanel: {
      title: "My Background",
      items: [
        "B.Tech Computer Science Engineering",
        "Final Year",
        "Software Development",
      ],
    },
    enjoyPanel: {
      title: "What I Enjoy",
      items: [
        "Building web applications",
        "Solving programming problems",
        "Exploring backend development",
        "Working with databases",
      ],
    },
  },
  journey: {
    label: "02 — DEVELOPMENT JOURNEY",
    headingTop: "From core logic to",
    headingAccent: "complete applications.",
    subtitle:
      "A progressive path through computer science foundations and full-stack software engineering.",
    steps: [
      {
        id: "programming-fundamentals",
        stepNumber: "01",
        title: "Programming Fundamentals",
        subtitle: "Python & JavaScript",
        description:
          "Building clear algorithmic thinking, modular code structure, and strong language fundamentals.",
        icon: "python",
      },
      {
        id: "dsa",
        stepNumber: "02",
        title: "Data Structures and Algorithms",
        subtitle: "Problem Solving",
        description:
          "Practicing structured problem-solving with trees, graphs, recursion, and complexity trade-offs.",
        icon: "dsa",
      },
      {
        id: "frontend-development",
        stepNumber: "03",
        title: "Frontend Development",
        subtitle: "React.js",
        description:
          "Crafting responsive component architectures, intuitive state flows, and interactive user interfaces.",
        icon: "react",
      },
      {
        id: "backend-development",
        stepNumber: "04",
        title: "Backend Development",
        subtitle: "Express.js",
        description:
          "Designing clean API endpoints, server-side validation, and structured application logic.",
        icon: "express",
      },
      {
        id: "database-management",
        stepNumber: "05",
        title: "Database Management",
        subtitle: "MySQL & MongoDB",
        description:
          "Modeling relational schemas and flexible document collections for reliable application data.",
        icon: "mysql",
      },
      {
        id: "full-stack-projects",
        stepNumber: "06",
        title: "Full-Stack Projects",
        subtitle: "End-to-End Systems",
        description:
          "Connecting interfaces, backend services, and databases into cohesive software applications.",
        icon: "fullstack",
      },
    ],
  },
  skills: {
    label: "03 — MY TOOLKIT",
    headingTop: "The tools behind",
    headingBottom: "my work.",
    subtitle:
      "Select a category or click any orbital node to inspect the core technologies I work with.",
    items: [
      {
        id: "python",
        name: "Python",
        category: "Programming",
        icon: "python",
        shortLabel: "PY",
      },
      {
        id: "javascript",
        name: "JavaScript",
        category: "Programming",
        icon: "javascript",
        shortLabel: "JS",
      },
      {
        id: "react",
        name: "React.js",
        category: "Frontend",
        icon: "react",
        shortLabel: "RE",
      },
      {
        id: "express",
        name: "Express.js",
        category: "Backend",
        icon: "express",
        shortLabel: "EX",
      },
      {
        id: "mongodb",
        name: "MongoDB",
        category: "Databases",
        icon: "mongodb",
        shortLabel: "MG",
      },
      {
        id: "mysql",
        name: "MySQL",
        category: "Databases",
        icon: "mysql",
        shortLabel: "SQL",
      },
      {
        id: "dsa",
        name: "Data Structures and Algorithms",
        category: "Programming",
        icon: "dsa",
        shortLabel: "DSA",
      },
    ],
  },
  projects: {
    label: "04 — SELECTED PROJECTS",
    headingTop: "Ideas turned",
    headingBottom: "into reality.",
    subtitle:
      "Scroll vertically to travel horizontally through interactive 3D project presentations.",
    items: [
      {
        id: "erp-system",
        number: "01",
        title: "ERP System",
        category: "Software Engineering",
        description:
          "Enterprise Resource Planning software project by Debasish Pradhan.",
        extendedOverview: "",
        problemStatement: "",
        solution: "",
        architectureDiagram: null,
        screenshotUrl: null,
        screenshots: [],
        technologies: [],
        filterCategories: [],
        features: [],
        githubUrl: "",
        liveUrl: "",
        mockupType: "erp-dashboard",
        gradientTheme: "amber-cream",
      },
      {
        id: "aurix",
        number: "02",
        title: "Aurix",
        category: "Software Application",
        description: "Software application project by Debasish Pradhan.",
        extendedOverview: "",
        problemStatement: "",
        solution: "",
        architectureDiagram: null,
        screenshotUrl: null,
        screenshots: [],
        technologies: [],
        filterCategories: [],
        features: [],
        githubUrl: "",
        liveUrl: "",
        mockupType: "aurix-futuristic",
        gradientTheme: "smoky-espresso",
      },
      {
        id: "smart-expense-tracker",
        number: "03",
        title: "Smart Expense Tracker",
        category: "Financial Dashboard Concept",
        description:
          "Financial dashboard concept exploring personal income tracking, monthly spending analytics, and savings visibility.",
        extendedOverview: "",
        problemStatement: "",
        solution: "",
        architectureDiagram: null,
        screenshotUrl: null,
        screenshots: [],
        technologies: [],
        filterCategories: [],
        features: [],
        proposedFeatures: [
          "Income and expense management",
          "Monthly spending analytics",
          "Category-wise expense breakdown",
          "Budget management",
          "Interactive financial charts",
          "Transaction history",
          "Savings overview",
        ],
        githubUrl: "",
        liveUrl: "",
        mockupType: "expense-devices",
        gradientTheme: "peach-gold",
      },
    ],
  },
  contrastBanner: {
    headingTop: "Always learning.",
    headingAccent: "Always building.",
    statement:
      "Every project is an opportunity to learn something new, improve my approach and become a better developer.",
  },
  contact: {
    label: "05 — GET IN TOUCH",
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
      // Optional: place your PDF in public/resume.pdf and it will auto-activate
      resume: "",
    },
  },
};
