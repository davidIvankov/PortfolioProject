import { projects } from "@/app/data/projects";
import type { ProjectId } from "@/app/data/projects";
import SkillBadge from "./skillBadge";
import { skillCategories, SkillId } from "@/app/data/skills";
import SkillProjectPreview from "./skillProjectPreview";

type SkillCategoryCardProps = {
  category: (typeof skillCategories)[number];
  selectedSkillId: SkillId | null;
  onSkillSelect: (id: SkillId) => void;
  interactiveSkillsIds: SkillId[];
  heighlightedSkillIds: SkillId[];
  onSkillHighlight: (projectId: ProjectId) => void;
};

export default function SkillCategoryCard({
  category,
  selectedSkillId,
  interactiveSkillsIds,
  onSkillSelect,
  heighlightedSkillIds,
  onSkillHighlight,
}: SkillCategoryCardProps) {
  const displayProjectPreview =
    selectedSkillId &&
    category.skills.some((skill) => skill.id === selectedSkillId);

  return (
    <div
      className="flex flex-col gap-5
    rounded-2xl border border-white/10
    bg-[#1D1B28]/60 p-5 h-full"
    >
      <h3
        className="flex items-center gap-3
      text-[22px] font-bold leading-tight
      text-zinc-100"
      >
        <category.icon
          className="size-6.5 shrink-0 text-indigo-400
  lg:size-8"
          strokeWidth={2}
          aria-hidden="true"
        />

        {category.name}
      </h3>

      <div
        className="flex flex-wrap gap-3
  md:gap-2.5
  lg:gap-3"
      >
        {category.skills.map((skill) =>
          interactiveSkillsIds.includes(skill.id) ? (
            <SkillBadge
              key={skill.id}
              skill={skill}
              onSelect={onSkillSelect}
              isSelected={skill.id === selectedSkillId}
              isHighlighted={heighlightedSkillIds.includes(skill.id)}
            />
          ) : (
            <SkillBadge
              key={skill.id}
              skill={skill}
              isSelected={false}
              isHighlighted={heighlightedSkillIds.includes(skill.id)}
            />
          ),
        )}
      </div>
      <ul className="flex flex-col gap-3 lg:mt-auto">
        {displayProjectPreview &&
          projects
            .filter((project) =>
              project.skillIds.some((skillId) => skillId === selectedSkillId),
            )
            .map((project) => (
              <li key={project.id}>
                <SkillProjectPreview
                  project={project}
                  skillId={selectedSkillId}
                  skills={category.skills}
                  onHighlight={onSkillHighlight}
                />
              </li>
            ))}
      </ul>
    </div>
  );
}
