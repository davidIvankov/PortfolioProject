"use client";

import { useState } from "react";
import RevealOnScroll from "@/components/ui/revealOnScroll";
import { skillCategories, type SkillId } from "@/app/data/skills";
import { projects, type ProjectId } from "@/app/data/projects";
import SkillCategoryCard from "./skillCategoryCard";

const interactiveSkillsIds = Array.from(
  new Set<SkillId>(
    projects.flatMap((project): readonly SkillId[] => project.skillIds),
  ),
);

export default function Skills() {
  const [selectedSkillId, setSelectedSkillId] = useState<SkillId | null>(null);

  const [highlightedProjectId, setHighlightedProjectId] =
    useState<ProjectId | null>(null);

  const highlightedSkillIds: SkillId[] = [
    ...(projects.find((project) => project.id === highlightedProjectId)
      ?.skillIds ?? []),
  ];

  const handleSkillClick = (skillId: SkillId) => {
    setSelectedSkillId((previousId) =>
      previousId === skillId ? null : skillId,
    );

    setHighlightedProjectId(null);
  };

  const handleSkillHighlight = (projectId: ProjectId) => {
    setHighlightedProjectId((previousId) =>
      previousId === projectId ? null : projectId,
    );
  };

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="w-full
        bg-[#151321]
        bg-[radial-gradient(ellipse_at_0%_0%,#221B3A_0%,transparent_60%),radial-gradient(ellipse_at_100%_100%,#1A2338_0%,transparent_60%)]"
    >
      <div
        className="mx-auto flex w-full max-w-7xl flex-col
          items-start
          px-4 py-12
          sm:px-12
          md:py-16
          lg:px-12 lg:py-24"
      >
        <p
          className="bg-linear-to-r
            from-indigo-500 via-indigo-400 to-violet-300
            bg-clip-text text-transparent
            text-sm font-semibold uppercase tracking-widest"
        >
          WHAT I USE
        </p>

        <RevealOnScroll className="pb-8 lg:pb-10">
          <h2
            id="skills-heading"
            className="mt-2 pb-4
              text-4xl font-semibold leading-tight tracking-tighter
              sm:text-5xl
              lg:text-6xl"
          >
            Technical skills<span className="text-indigo-500">.</span>
          </h2>

          <p
            className="text-base font-normal leading-relaxed
              text-zinc-400
              sm:text-lg
              lg:text-xl"
          >
            Select a highlighted skill to see where I used it.
          </p>
        </RevealOnScroll>

        <div
          className="grid w-full grid-cols-1 gap-4
            md:grid-cols-2 md:items-stretch md:gap-5
            lg:gap-6"
        >
          {skillCategories.map((category) => (
            <RevealOnScroll key={category.name} className="h-full min-w-0">
              <SkillCategoryCard
                category={category}
                interactiveSkillsIds={interactiveSkillsIds}
                selectedSkillId={selectedSkillId}
                onSkillSelect={handleSkillClick}
                heighlightedSkillIds={highlightedSkillIds}
                onSkillHighlight={handleSkillHighlight}
              />
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
