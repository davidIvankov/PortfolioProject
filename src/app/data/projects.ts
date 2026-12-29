import type { Project } from "@/app/types/project";

export const projects = [
  {
    id: "collabplan",
    featured: true,
    projectUrl:
      "https://collabplan.f9zj85wh85y6m.eu-central-1.cs.amazonlightsail.com/",
    title: "CollabPlan",
    githubUrl: "https://github.com/davidIvankov/CollabPlan",
    description:
      "A full-stack project planning app for remote teams, featuring collaborative task management, calendar booking and AI-assisted duration estimates.",
    image: "/images/projects/collabplan/dashboard.png",
    imageAlt: "CollabPlan dashboard showing the project planning interface",
    skillIds: [
      "vue",
      "typescript",
      "nodejs",
      "express",
      "postgresql",
      "trpc",
      "html",
      "css",
      "rest-api",
      "zod",
      "kysely",
      "git",
      "github",
      "docker",
      "github-actions",
      "vitest",
      "playwright",
    ],
  },
  {
    id: "portfolio",
    featured: false,
    title: "Personal Portfolio",
    description:
      "My personal developer portfolio, built with Next.js, TypeScript and Tailwind CSS to showcase my projects and development skills.",
    skillIds: [
      "react",
      "nextjs",
      "typescript",
      "tailwindcss",
      "html",
      "css",
      "git",
      "github",
    ],
  },
] as const satisfies readonly Project[];

export const featuredProjects = projects.filter((project) => project.featured);

export type ProjectId = (typeof projects)[number]["id"];
