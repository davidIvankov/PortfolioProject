import type { SkillId } from "../data/skills";

type BaseProject = {
  id: string;
  name: string;
  description: string;
  technologies: SkillId[];
  githubUrl?: string;
  liveUrl?: string;
};

export type FeaturedProject = BaseProject & {
  featured: true;
  image: string;
  caseStudyUrl: string;
};

export type OtherProject = BaseProject & {
  featured: false;
};

export type Project = FeaturedProject | OtherProject;
