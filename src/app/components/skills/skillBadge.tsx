import { SkillId } from "@/app/data/skills";
import type { Skill } from "@/app/types/skill";

type SkillBadgeProps = {
  skill: Skill;
  onSelect?: (id: SkillId) => void;
  isSelected: boolean;
  isHighlighted?: boolean;
};

export default function SkillBadge({
  skill,
  onSelect,
  isSelected,
  isHighlighted = false,
}: SkillBadgeProps) {
  return (
    <span
      className={`inline-flex min-h-11 items-center gap-2
  rounded-xl border
  px-3 py-2
  text-[15px] font-medium leading-normal
  transition-all duration-200
  lg:gap-2.5 lg:px-4 lg:py-2.5
  lg:text-base
    ${
      isSelected
        ? "border-violet-400 bg-violet-600/50 text-white shadow-[0_0_16px_rgba(139,92,246,0.3)] cursor-pointer"
        : isHighlighted
          ? "border-cyan-400/70 bg-cyan-500/15 text-cyan-200 shadow-[0_0_12px_rgba(34,211,238,0.15)]"
          : onSelect
            ? "border-violet-400/60 bg-white/2 text-zinc-100 hover:bg-violet-500/15 hover:border-violet-400 cursor-pointer"
            : "border-white/20 bg-white/2 text-zinc-300"
    }`}
      onClick={() => onSelect && onSelect(skill.id as SkillId)}
    >
      <skill.icon
        className="size-5.5 shrink-0 lg:size-6"
        color={skill.color}
        aria-hidden="true"
      />

      {skill.name}
    </span>
  );
}
