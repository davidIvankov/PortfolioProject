import type { SkillCategory } from "../types/skill";

import { Monitor, Server, Database, Wrench } from "lucide-react";

import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiVuedotjs,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiTrpc,
  SiZod,
  SiPostgresql,
  SiSqlite,
  SiGit,
  SiGithub,
  SiDocker,
  SiGithubactions,
  SiVitest,
} from "react-icons/si";

import { TbApi, TbDatabase, TbMasksTheater } from "react-icons/tb";

export const skillCategories = [
  {
    name: "Frontend",
    icon: Monitor,
    skills: [
      {
        id: "html",
        name: "HTML",
        icon: SiHtml5,
        color: "#E34F26",
      },
      {
        id: "css",
        name: "CSS",
        icon: SiCss,
        color: "#A855F7",
      },
      {
        id: "javascript",
        name: "JavaScript",
        icon: SiJavascript,
        color: "#F7DF1E",
      },
      {
        id: "typescript",
        name: "TypeScript",
        icon: SiTypescript,
        color: "#3178C6",
      },
      {
        id: "react",
        name: "React",
        icon: SiReact,
        color: "#61DAFB",
      },
      {
        id: "nextjs",
        name: "Next.js",
        icon: SiNextdotjs,
        color: "#FFFFFF",
      },
      {
        id: "vue",
        name: "Vue.js",
        icon: SiVuedotjs,
        color: "#42B883",
      },
      {
        id: "tailwindcss",
        name: "Tailwind CSS",
        icon: SiTailwindcss,
        color: "#38BDF8",
      },
    ],
  },
  {
    name: "Backend",
    icon: Server,
    skills: [
      {
        id: "nodejs",
        name: "Node.js",
        icon: SiNodedotjs,
        color: "#5FA04E",
      },
      {
        id: "express",
        name: "Express.js",
        icon: SiExpress,
        color: "#FFFFFF",
      },
      {
        id: "trpc",
        name: "tRPC",
        icon: SiTrpc,
        color: "#398CCB",
      },
      {
        id: "rest-api",
        name: "REST APIs",
        icon: TbApi,
        color: "#60A5FA",
      },
      {
        id: "zod",
        name: "Zod",
        icon: SiZod,
        color: "#4285D4",
      },
    ],
  },
  {
    name: "Databases",
    icon: Database,
    skills: [
      {
        id: "postgresql",
        name: "PostgreSQL",
        icon: SiPostgresql,
        color: "#659ACD",
      },
      {
        id: "sqlite",
        name: "SQLite",
        icon: SiSqlite,
        color: "#44A8D8",
      },
      {
        id: "kysely",
        name: "Kysely",
        icon: TbDatabase,
        color: "#A78BFA",
      },
    ],
  },
  {
    name: "Testing & Tools",
    icon: Wrench,
    skills: [
      {
        id: "git",
        name: "Git",
        icon: SiGit,
        color: "#F05032",
      },
      {
        id: "github",
        name: "GitHub",
        icon: SiGithub,
        color: "#FFFFFF",
      },
      {
        id: "docker",
        name: "Docker",
        icon: SiDocker,
        color: "#2496ED",
      },
      {
        id: "github-actions",
        name: "GitHub Actions",
        icon: SiGithubactions,
        color: "#2088FF",
      },
      {
        id: "vitest",
        name: "Vitest",
        icon: SiVitest,
        color: "#FCC72B",
      },
      {
        id: "playwright",
        name: "Playwright",
        icon: TbMasksTheater,
        color: "#45BA4B",
      },
    ],
  },
] as const satisfies readonly SkillCategory[];

export type SkillId = (typeof skillCategories)[number]["skills"][number]["id"];
