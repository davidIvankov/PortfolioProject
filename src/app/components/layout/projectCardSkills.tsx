"use client";
import { useState } from "react";
import { skillCategories, SkillId } from "@/app/data/skills";
import { FeaturedProject } from "@/app/types/project";

export default function ProjectCardSkills({
  project,
}: {
  project: FeaturedProject;
}) {
  const [displayedSkill, setDisplayedSkill] = useState<SkillId[]>(
    project.skillIds.slice(0, 6),
  );

  return (
    <div className="flex flex-wrap gap-2">
      {displayedSkill
        .map((skillId) => {
          const skillName = skillCategories
            .find((category) =>
              category.skills.some((skill) => skill.id === skillId),
            )
            ?.skills.find((skill) => skill.id === skillId)?.name;
          return skillName;
        })
        .map((skillName) => (
          <span
            key={skillName}
            className="rounded-full bg-white/10 px-3 py-1.5 text-sm text-slate-200 lg:text-base"
          >
            {skillName}
          </span>
        ))}
      {project.skillIds.length > 6 && (
        <button
          onClick={() =>
            setDisplayedSkill(
              displayedSkill.length > 6
                ? displayedSkill.slice(0, 6)
                : project.skillIds,
            )
          }
          className="rounded-full border border-slate-500/60 px-3 py-1.5 text-sm text-slate-200 lg:text-base hover:bg-white/10 transition-colors"
        >
          {displayedSkill.length > 6
            ? "Show less"
            : `+${project.skillIds.length - displayedSkill.length}`}
        </button>
      )}
    </div>
  );
}
