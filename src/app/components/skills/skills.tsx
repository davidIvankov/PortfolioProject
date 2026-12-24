"use client";
import RevealOnScroll from "@/components/ui/revealOnScroll";
import { skillCategories, SkillId } from "@/app/data/skills";
import SkillCategoryCard from "./skillCategoryCard";
import { useState } from "react";
import { projects } from "@/app/data/projects";
import type { ProjectId } from "@/app/data/projects";

export default function Skills() {
  const [selectedSkillId, setSelectedSkillId] = useState<SkillId | null>(null);
  const [heighlightedSkillIds, setHeighlightedSkillIds] = useState<SkillId[]>(
    [],
  );

  const handleSkillClick = (skillId: SkillId) => {
    if (selectedSkillId === skillId) {
      setSelectedSkillId(null);
      return;
    }
    setSelectedSkillId(skillId);
  };

  const handleSkillHighlight = (projectId: ProjectId) => {
    const newHeighlightedSkillIds = projects.find(
      (project) => project.id === projectId,
    )?.skillIds;

    if (newHeighlightedSkillIds) {
      setHeighlightedSkillIds(newHeighlightedSkillIds);
    }
  };

  const interactiveSkillsIds = Array.from(
    new Set(projects.flatMap((project) => project.skillIds)),
  );

  return (
    <section
      id="skills"
      className="
    w-full pb-12
    bg-[#151321]
    bg-[radial-gradient(ellipse_at_0%_0%,#221B3A_0%,transparent_60%),radial-gradient(ellipse_at_100%_100%,#1A2338_0%,transparent_60%)]"
    >
      <div
        className="mx-auto flex w-full max-w-7xl flex-col
      items-start
      px-4 py-12
      sm:px-12 sm:py-20
      lg:py-12"
      >
        <p
          className="bg-linear-to-r
        from-indigo-500 via-indigo-400 to-violet-300
        bg-clip-text text-transparent
        text-sm font-semibold uppercase tracking-widest"
        >
          WHAT I USE
        </p>

        <RevealOnScroll className="pb-8">
          <h2
            className="mt-2 pb-4
          text-4xl font-semibold leading-tight tracking-tighter
          sm:text-5xl lg:text-6xl"
          >
            Technical skills<span className="text-indigo-500">.</span>
          </h2>

          <p
            className="text-base font-normal leading-relaxed
          text-zinc-400
          sm:text-lg lg:text-xl"
          >
            Tap a highlighted skill to see where I used it.
          </p>
        </RevealOnScroll>

        <div className="flex w-full flex-col gap-4">
          {skillCategories.map((category) => (
            <SkillCategoryCard
              key={category.name}
              category={category}
              interactiveSkillsIds={interactiveSkillsIds}
              selectedSkillId={selectedSkillId}
              onSkillSelect={handleSkillClick}
              heighlightedSkillIds={heighlightedSkillIds}
              onSkillHighlight={handleSkillHighlight}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
