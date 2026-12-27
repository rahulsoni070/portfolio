import { FaGithub, FaLinkedin, FaXTwitter, FaEnvelope, FaHashnode } from "react-icons/fa6";

export const personal = {
  name: "Rahul Soni",
  role: "Full Stack Developer (AI-Integrated Apps)",
  tagline:
    "I build and deploy complete web apps with React, Next.js, Node.js, PostgreSQL and MongoDB, and add LLM agents with safety rules enforced on the server.",
  location: "Jaipur, India · Open to relocation",
  portfolioUrl: "https://rahulsoni.vercel.app/",
  resumeUrl: "/Rahul_Soni_Resume.pdf",
};


export const socials = [
  { name: "GitHub", url: "https://github.com/rahulsoni070", icon: FaGithub },
  { name: "LinkedIn", url: "https://linkedin.com/in/rahulsoni0707", icon: FaLinkedin },
  { name: "Hashnode", url: "https://rahulsoni070.hashnode.dev", icon: FaHashnode },
  { name: "Twitter", url: "https://x.com/Rahulso43411291", icon: FaXTwitter },
  { name: "Email", url: "mailto:rahulsoni66676@gmail.com", icon: FaEnvelope },
];

export const about = [
  "I'm a final-year B.Tech CSE student at JECRC University (graduating June 2027) and a full stack developer who builds and deploys complete web applications, from the React or Next.js frontend to the Node.js API and the database behind it.",
  "Most recently I shipped Twiggy Genie, a live AI food-ordering agent with its own MCP server, server-side safety guardrails and an automated evaluation suite. I built it for the AI Engineer track of India AI Open 2026.",
  "I've also built apps with Google OAuth, role-based access, MongoDB aggregation pipelines, Cloudinary uploads and real-time Socket.IO messaging, and I write about my work on Hashnode.",
];

export const projects = [
  {
    title: "Twiggy Genie",
    subtitle: "AI Food-Ordering Agent & MCP Server",
    period: "Dec 2026",
    description:
      "A food-ordering app you can click, chat or speak to, with an 8-tool MCP server for other AI assistants. Diet and allergy rules are enforced in server code, with live order tracking and shared group carts.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle ORM", "AI SDK", "MCP"],
    liveUrl: "https://twiggy-genie-three-ruby.vercel.app/",
    codeUrl: "https://github.com/rahulsoni070/twiggy-genie",
  },
  {
    title: "KaviosPix",
    subtitle: "Photo Management REST API & Cloud Storage",
    period: "Sep 2026",
    description:
      "A Google Photos-style media platform featuring secure album creation, Cloudinary image uploads with rollback protection, tag-based search, and owner vs. shared-user permissions.",
    tech: ["Node.js", "Express", "MongoDB", "OAuth 2.0", "Cloudinary", "React"],
    liveUrl: "https://kaviospix-rahul.vercel.app/",
    codeUrl: "https://github.com/rahulsoni070/kaviospix",
  },
  {
    title: "Chatter",
    subtitle: "Real-Time One-to-One Messaging Platform",
    period: "Sep 2026",
    description:
      "A high-performance chat application powered by Socket.IO and MongoDB, supporting private 1-on-1 messaging rooms, live typing indicators, online presence, and sent-delivered-read receipts.",
    tech: ["Node.js", "Express", "Socket.IO", "MongoDB", "React"],
    liveUrl: "https://chat-app-frontend-psi-roan.vercel.app/",
    codeUrl: "https://github.com/rahulsoni070/Chat-app",
  },
  {
    title: "Anvaya CRM",
    subtitle: "Lead Management REST API & Analytics Dashboard",
    period: "Aug 2026",
    description:
      "A full-featured sales CRM with 19 REST endpoints and JWT authentication, enabling sales teams to capture leads, assign agents, track status pipelines, and visualize conversion reports with Recharts.",
    tech: ["Node.js", "Express", "MongoDB", "JWT", "React", "Recharts"],
    liveUrl: "https://anvaya-crm-frontend-bice.vercel.app/",
    codeUrl: "https://github.com/rahulsoni070/anvaya-crm",
  },
  {
    title: "Workasana",
    subtitle: "Task & Project Management Platform",
    period: "Aug 2026",
    description:
      "An Asana-inspired project management platform with an 18-endpoint REST API and 5 relational Mongoose schemas, featuring multi-filter task workflows, team ownership, and sprint velocity charts.",
    tech: ["Node.js", "Express", "MongoDB", "JWT", "React", "Chart.js"],
    liveUrl: "https://workasana-frontend-pearl.vercel.app/",
    codeUrl: "https://github.com/rahulsoni070/workasana",
  },
  {
    title: "ShopEasy",
    subtitle: "Modern E-Commerce Storefront & Dashboard",
    period: "Feb 2026 – Mar 2026",
    description:
      "A responsive e-commerce storefront with dynamic search, category and rating filters, multi-tier price sorting, size-aware carts, persistent wishlists, and checkout simulation.",
    tech: ["React", "Bootstrap", "Node.js", "Express", "MongoDB"],
    liveUrl: "https://major-project-sigma-snowy.vercel.app/",
    codeUrl: "https://github.com/rahulsoni070/shopeasy",
  },
];


export const skills = {
  Frontend: ["React.js", "Next.js", "Redux", "React Router", "Tailwind CSS", "HTML5", "CSS3", "Recharts"],
  Backend: ["Node.js", "Express.js", "REST APIs", "JWT", "Google OAuth 2.0", "bcrypt", "Role-based access", "Socket.IO", "SSE"],
  "AI / LLM": ["LLM agents", "Tool calling", "Model Context Protocol (MCP)", "Vercel AI SDK", "OpenRouter & Gemini APIs", "Prompt engineering", "Structured outputs (Zod)", "Guardrails", "LLM evaluation"],
  Databases: ["PostgreSQL", "Transactions & row locking", "Indexes", "Drizzle ORM", "MongoDB", "Aggregation pipelines"],
  Languages: ["JavaScript (ES6+)", "TypeScript", "Python", "SQL", "C++"],
  "Tools & Cloud": ["Git", "GitHub", "Vitest", "Postman", "Vercel", "Render", "Neon", "Cloudinary", "Claude Code"],
  "Core CS": ["Data Structures & Algorithms (C++)", "OOP", "DBMS", "Operating Systems", "Computer Networks"],
};
