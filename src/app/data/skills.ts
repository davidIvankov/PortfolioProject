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

import { TbApi, TbDatabase, TbSql, TbMasksTheater } from "react-icons/tb";

export const skillCategories = [
  {
    name: "Frontend",
    icon: Monitor,
    skills: [
      {
        id: "html",
        name: "HTML",
        icon: SiHtml5,
      },
      {
        id: "css",
        name: "CSS",
        icon: SiCss,
      },
      {
        id: "javascript",
        name: "JavaScript",
        icon: SiJavascript,
      },
      {
        id: "typescript",
        name: "TypeScript",
        icon: SiTypescript,
      },
      {
        id: "react",
        name: "React",
        icon: SiReact,
      },
      {
        id: "nextjs",
        name: "Next.js",
        icon: SiNextdotjs,
      },
      {
        id: "vue",
        name: "Vue.js",
        icon: SiVuedotjs,
      },
      {
        id: "tailwindcss",
        name: "Tailwind CSS",
        icon: SiTailwindcss,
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
      },
      {
        id: "express",
        name: "Express.js",
        icon: SiExpress,
      },
      {
        id: "trpc",
        name: "tRPC",
        icon: SiTrpc,
      },
      {
        id: "rest-api",
        name: "REST APIs",
        icon: TbApi,
      },
      {
        id: "zod",
        name: "Zod",
        icon: SiZod,
      },
    ],
  },
  {
    name: "Databases",
    icon: Database,
    skills: [
      {
        id: "sql",
        name: "SQL",
        icon: TbSql,
      },
      {
        id: "postgresql",
        name: "PostgreSQL",
        icon: SiPostgresql,
      },
      {
        id: "sqlite",
        name: "SQLite",
        icon: SiSqlite,
      },
      {
        id: "kysely",
        name: "Kysely",
        icon: TbDatabase,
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
      },
      {
        id: "github",
        name: "GitHub",
        icon: SiGithub,
      },
      {
        id: "docker",
        name: "Docker",
        icon: SiDocker,
      },
      {
        id: "github-actions",
        name: "GitHub Actions",
        icon: SiGithubactions,
      },
      {
        id: "vitest",
        name: "Vitest",
        icon: SiVitest,
      },
      {
        id: "playwright",
        name: "Playwright",
        icon: TbMasksTheater,
      },
    ],
  },
] as const satisfies readonly SkillCategory[];

export type SkillId = (typeof skillCategories)[number]["skills"][number]["id"];
