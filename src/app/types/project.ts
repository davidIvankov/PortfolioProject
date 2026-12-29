import type { SkillId } from "@/app/data/skills";

type BaseProject = {
  id: string;
  title: string;
  description: string;
  skillIds: SkillId[];
};

export type FeaturedProject = BaseProject & {
  featured: true;
  image: string;
  githubUrl: string;
  imageAlt: string;
  projectUrl: string;
};

export type NonFeaturedProject = BaseProject & {
  featured: false;
  projectUrl?: string;
};

export type Project = FeaturedProject | NonFeaturedProject;
