import type { IconType } from "react-icons";
import type { LucideIcon } from "lucide-react";

export type Skill = {
  id: string;
  name: string;
  icon: IconType;
  color: string;
};

export type SkillCategory = {
  name: string;
  icon: LucideIcon;
  skills: readonly Skill[];
};
