import { siteConfig } from "@/data/site-config";

export type ProfileDetail = {
  id: string;
  label: string;
  value: string;
};

export const profileContent = {
  availability:
    "Currently a Digital Transformation Intern at PT DENSO Indonesia",

  heroSummary:
    "I build modern web applications and data-driven solutions designed to solve real-world problems.",

  aboutTitle: "A little about me",

  aboutParagraphs: [
    "I'm a fresh graduate in Informatics Engineering with an interest in building useful and accessible web applications. I enjoy working across web development, data analysis, and machine learning.",

    "I'm currently a Digital Transformation Intern at PT DENSO Indonesia, where I support machine data acquisition and production monitoring initiatives in Production Engineering.",

    "Previously, I completed a three-month internship as a Web Developer Intern at Nutrifood, working with Django, admin dashboards, and data visualization. I also continue developing personal projects to strengthen my full-stack development and problem-solving skills.",
  ],

  contactTitle: "Let's work together",

  contactDescription:
    "I'm currently open to junior web development opportunities, internships, and projects where I can contribute while continuing to grow as a developer.",
} as const;

export const profileDetails: readonly ProfileDetail[] = [
  {
    id: "status",
    label: "Status",
    value: siteConfig.status,
  },
  {
    id: "web-developer-intern",
    label: "Experience",
    value: "Web Developer Intern",
  },
  {
    id: "digital-transformation",
    label: "Experience",
    value: "Digital Transformation & Web Development",
  },
  {
    id: "focus",
    label: "Focus",
    value: "Web Development & Data",
  },
];