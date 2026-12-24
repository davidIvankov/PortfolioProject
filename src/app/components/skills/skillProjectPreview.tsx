import { SkillId } from "@/app/data/skills";
import type { ProjectId } from "@/app/data/projects";
import { Project } from "@/app/types/project";
import { Skill } from "@/app/types/skill";
import { Layers, Highlighter, ArrowUpRight } from "lucide-react";

export default function SkillProjectPreview({
  project,
  skillId,
  skills,
  onHighlight,
}: {
  project: Project;
  skillId: SkillId;
  skills: readonly Skill[];
  onHighlight: (projectId: ProjectId) => void;
}) {
  return (
    <div
      className="flex items-center gap-3
    rounded-xl border border-violet-400/20
    bg-violet-500/10 p-4
    transition-colors duration-200
    hover:border-violet-400/40 hover:bg-violet-500/20"
    >
      <button
        type="button"
        onClick={() => onHighlight(project.id as ProjectId)}
        className="flex flex-1 items-center gap-3
      cursor-pointer text-left"
      >
        <Layers
          className="size-6 shrink-0 text-violet-300"
          aria-hidden="true"
        />

        <div className="flex flex-col gap-1">
          <span className="text-lg font-semibold text-white">
            {project.title}
          </span>

          <span className="text-sm font-normal text-zinc-300">
            Built with {skills.find((skill) => skill.id === skillId)?.name}
          </span>

          <span className="flex items-center gap-1.5 text-xs font-medium text-violet-300">
            <Highlighter className="size-3.5" aria-hidden="true" />
            Highlight {project.skillIds.length} related skills
          </span>
        </div>
      </button>

      {project.projectUrl && (
        <a
          href={project.projectUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.title}`}
          className="flex size-10 shrink-0 items-center justify-center
        rounded-lg border border-white/10
        text-zinc-200
        transition-colors duration-200
        hover:bg-violet-500/30 hover:text-white"
        >
          <ArrowUpRight className="size-5" />
        </a>
      )}
    </div>
  );
}
