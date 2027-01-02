import type { LucideIcon } from "lucide-react";

export type DiagramNodeElement = {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  highlighted?: boolean;
};
