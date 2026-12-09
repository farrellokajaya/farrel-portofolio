export type ProjectStatus =
  | "Completed"
  | "In development"
  | "In progress";

export type Project = {
  title: string;
  category: string;
  year: string;
  status: ProjectStatus;
  summary: string;
  technologies: string[];
  image?: {
    src: string;
    alt: string;
  };
  githubUrl?: string;
  liveUrl?: string;
};

export const featuredProjects: Project[] = [
   {
    title: "Expense Reimbursement",
    category: "Full-stack web application",
    year: "2026",
    status: "In progress",
    summary:
      "An internal web application for managing employee reimbursements. Employees submit claims with receipts, managers approve or reject them, and finance teams record payments and review monthly totals.",
    technologies: ["Spring Boot", "PostgreSQL", "React", "TypeScript"],
  },
  {
    title: "DX Monitoring System",
    category: "Full-stack web application",
    year: "2026",
    status: "In progress",
    summary:
      "A centralized dashboard for SMD assembly lines that brings together production insights, PCB traceability, and shop-floor monitoring. It helps teams evaluate KPIs, target attainment, and output trends, monitor line conditions, machine status, and work in progress (WIP), and investigate quality issues using PCB histories that include machines visited, process timestamps, and inspection results.",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "SQL Server",
    ],
  },
  {
    title: "DX Universal Data Logger — Frontend",
    category: "Web application",
    year: "2026",
    status: "Completed",
    summary:
      "A web console for configuring PLC connections and data collection rules, deploying configurations to edge devices, and monitoring device health and data transmissions.",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS"],
  },
  {
    title: "DX Universal Data Logger — Web Backend",
    category: "REST API",
    year: "2026",
    status: "Completed",
    summary:
      "A REST API that manages user access, industrial assets, and versioned PLC configurations. It provides monitoring data for the web console and exposes raw PLC readings to other applications.",
    technologies: ["Node.js", "Express.js", "Sequelize", "SQL Server"],
  },
  {
    title: "DX Universal Data Logger — Edge Backend",
    category: "Edge ingestion service",
    year: "2026",
    status: "Completed",
    summary:
      "A device-facing API that activates and authenticates edge devices, delivers their assigned configurations, and stores raw PLC data batches, heartbeats, and device logs.",
    technologies: ["Node.js", "Express.js", "Sequelize", "SQL Server"],
  },
  {
    title: "DX Universal Data Logger — Node-RED Collector",
    category: "Industrial edge application",
    year: "2026",
    status: "Completed",
    summary:
      "An edge application that reads Omron and Keyence PLCs using scheduled or change-triggered collection. It buffers readings in SQLite and sends them to the server in batches, retrying failed transmissions.",
    technologies: ["Node-RED", "JavaScript", "SQLite", "Omron FINS", "Keyence TCP"],
  },
  {
    title: "Soundify",
    category: "Full-stack web application",
    year: "2026",
    status: "Completed",
    summary:
      "A Spotify-inspired music application built with the MERN stack, featuring authentication, admin-managed music content, media uploads, playback, favorites, playlists, queue management, and listening history.",
    technologies: [
      "MongoDB",
      "Express.js",
      "React",
      "Node.js",
    ],
    githubUrl:
      "https://github.com/farrellokajaya/Spotify_MERN",
    liveUrl:
      "https://soundify-frontend.vercel.app/",
  },
  {
    title: "Laravel Ecommerce",
    category: "Full-stack ecommerce",
    year: "2026",
    status: "Completed",
    summary:
      "An ecommerce application with separate user and admin workflows, product management, cart and checkout, Stripe payment, order tracking, and invoice support.",
    technologies: [
      "Laravel",
      "PHP",
      "MariaDB",
      "Blade",
      "Stripe",
    ],
    githubUrl:
      "https://github.com/farrellokajaya/Laravel_Ecommerce",
    liveUrl:
      "https://laravel-ecommerce-cqfh.onrender.com/",
  },
  {
    title: "Expense & Budget Visualizer",
    category: "Frontend web application",
    year: "2026",
    status: "Completed",
    summary:
      "A responsive expense and budget dashboard for recording transactions and visualizing spending against a defined budget.",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
    ],
    githubUrl:
      "https://github.com/farrellokajaya/CodingCamp-22June26-farrellokajaya",
    liveUrl:
      "https://farrellokajaya.github.io/CodingCamp-22June26-farrellokajaya/",
  },
  {
    title: "YouTube Sentiment Analysis Dashboard",
    category:
      "Machine learning and data analysis",
    year: "2026",
    status: "Completed",
    summary:
      "An interactive dashboard for analyzing sentiment in YouTube comments. It includes dataset exploration, sentiment filtering, text visualization, model evaluation, and real-time sentiment prediction.",
    technologies: [
      "Python",
      "Streamlit",
      "Pandas",
      "Scikit-learn",
      "TF-IDF",
      "Linear SVM",
    ],
    githubUrl:
      "https://github.com/farrellokajaya/Youtube-Sentiment-Analysis-Dashboard",
  },
  {
    title: "CareerFlow",
    category: "Full-stack web application",
    year: "2026",
    status: "In development",
    summary:
      "A job application tracking platform for managing companies, job applications, application stages, and recruitment progress through a structured dashboard.",
    technologies: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Auth.js",
      "Tailwind CSS",
    ],
    githubUrl:
      "https://github.com/farrellokajaya/careerflow",
  },
];