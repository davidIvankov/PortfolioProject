import type { Project } from "@/app/types/project";

export const projects: Project[] = [
  {
    id: "collabplan",
    projectUrl:
      "https://collabplan.f9zj85wh85y6m.eu-central-1.cs.amazonlightsail.com/",
    title: "CollabPlan",
    description:
      "A full-stack project planning app for remote teams, featuring task management, collaboration, and AI-powered scheduling.",
    image: "/images/projects/collabplan/dashboard.png",
    imageAlt: "CollabPlan dashboard showing the project planning interface",
    technologies: [
      "Vue 3",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "tRPC",
    ],
  },
];
