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

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  icon: SkillIconKey;
  japaneseTag: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  japaneseLabel: string;
  description: string;
  extendedOverview?: string;
  screenshotUrl?: string | null;
  technologies?: string[];
  githubUrl?: string;
  liveUrl?: string;
  accentHue: "gold" | "vermilion";
}

export interface ContactLinks {
  email?: string;
  github?: string;
  linkedin?: string;
  resume?: string;
}

export interface AboutRow {
  label: string;
  value: string;
}

export interface ChapterMeta {
  id: string;
  number: string;
  label: string;
  japanese: string;
}

export interface PortfolioData {
  identity: {
    monogram: string;
    name: string;
    firstName: string;
    lastName: string;
    title: string;
    education: string;
    heroLabel: string;
    heroDescription: string;
    /**
     * Background artwork path rendered persistently behind the portfolio.
     */
    backgroundImageUrl: string;
    /**
     * Set to a valid image path (e.g. "/images/portrait.jpg") to reveal
     * the optional portrait slot in the hero section. Leave null to keep hidden.
     */
    portraitUrl: string | null;
    portraitAlt: string;
  };
  chapters: ChapterMeta[];
  about: {
    japaneseLabel: string;
    heading: string;
    paragraphs: string[];
    rows: AboutRow[];
  };
  skills: {
    japaneseLabel: string;
    heading: string;
    subtitle: string;
    items: SkillItem[];
  };
  projects: {
    japaneseLabel: string;
    heading: string;
    subtitle: string;
    items: ProjectItem[];
  };
  contact: {
    japaneseLabel: string;
    heading: string;
    message: string;
    links: ContactLinks;
  };
}

export const portfolioData: PortfolioData = {
  identity: {
    monogram: "DP",
    name: "Debasish Pradhan",
    firstName: "DEBASISH",
    lastName: "PRADHAN",
    title: "Developer",
    education: "Final-year B.Tech Computer Science Engineering student",
    heroLabel: "PORTFOLIO / DEVELOPER",
    heroDescription:
      "Final-year Computer Science Engineering student exploring software development, building web applications and solving problems through code.",
    backgroundImageUrl: "/images/temple-night-bg.jpg",
    portraitUrl: null,
    portraitAlt: "Portrait of Debasish Pradhan",
  },
  chapters: [
    { id: "hero", number: "01", label: "Home", japanese: "序幕" },
    { id: "about", number: "02", label: "About", japanese: "自己紹介" },
    { id: "skills", number: "03", label: "Skills", japanese: "技術" },
    { id: "projects", number: "04", label: "Projects", japanese: "作品" },
    { id: "contact", number: "05", label: "Contact", japanese: "連絡" },
  ],
  about: {
    japaneseLabel: "自己紹介",
    heading: "About Me",
    paragraphs: [
      "I'm Debasish Pradhan, a final-year B.Tech Computer Science Engineering student with an interest in software development and problem-solving.",
      "I enjoy building applications, working with databases and exploring how frontend and backend technologies come together to create useful software.",
    ],
    rows: [
      { label: "Education", value: "B.Tech CSE" },
      { label: "Current Stage", value: "Final Year" },
      { label: "Focus", value: "Software Development" },
    ],
  },
  skills: {
    japaneseLabel: "技術",
    heading: "Technical Arsenal",
    subtitle:
      "Core languages, frameworks, databases, and computer science foundations.",
    items: [
      {
        id: "python",
        name: "Python",
        category: "Programming",
        icon: "python",
        japaneseTag: "言語",
      },
      {
        id: "javascript",
        name: "JavaScript",
        category: "Programming",
        icon: "javascript",
        japaneseTag: "言語",
      },
      {
        id: "react",
        name: "React.js",
        category: "Frontend",
        icon: "react",
        japaneseTag: "画面",
      },
      {
        id: "express",
        name: "Express.js",
        category: "Backend",
        icon: "express",
        japaneseTag: "基盤",
      },
      {
        id: "mysql",
        name: "MySQL",
        category: "Databases",
        icon: "mysql",
        japaneseTag: "記録",
      },
      {
        id: "mongodb",
        name: "MongoDB",
        category: "Databases",
        icon: "mongodb",
        japaneseTag: "記録",
      },
      {
        id: "dsa",
        name: "Data Structures and Algorithms",
        category: "Computer Science",
        icon: "dsa",
        japaneseTag: "論理",
      },
    ],
  },
  projects: {
    japaneseLabel: "作品",
    heading: "Selected Works",
    subtitle:
      "Scroll or navigate horizontally to explore selected software projects.",
    items: [
      {
        id: "erp-system",
        number: "01",
        title: "ERP System",
        japaneseLabel: "作品一",
        description:
          "Software project by Debasish Pradhan. Add project description, technology tags, screenshots, and repository links in src/data/portfolio.ts.",
        extendedOverview: "",
        screenshotUrl: null,
        technologies: [],
        githubUrl: "",
        liveUrl: "",
        accentHue: "gold",
      },
      {
        id: "aurix",
        number: "02",
        title: "Aurix",
        japaneseLabel: "作品二",
        description:
          "Software project by Debasish Pradhan. Add project description, technology tags, screenshots, and repository links in src/data/portfolio.ts.",
        extendedOverview: "",
        screenshotUrl: null,
        technologies: [],
        githubUrl: "",
        liveUrl: "",
        accentHue: "vermilion",
      },
    ],
  },
  contact: {
    japaneseLabel: "連絡",
    heading: "Let's Build Something.",
    message:
      "Have an idea, an opportunity, or simply want to connect? I'd love to hear from you.",
    links: {
      // Populate any field below with a real address or URL to reveal it in the UI.
      email: "",
      github: "",
      linkedin: "",
      resume: "",
    },
  },
};
