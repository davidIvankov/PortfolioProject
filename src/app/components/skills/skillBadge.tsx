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
      className={`inline-flex items-center gap-2
    rounded-xl border px-3 py-2
    text-[15px] font-medium leading-normal
    transition-all duration-200
    lg:text-base
    ${
      isSelected
        ? "border-violet-400 bg-violet-600/50 text-white shadow-[0_0_16px_rgba(139,92,246,0.3)] cursor-pointer"
        : isHighlighted
          ? "border-violet-300 bg-violet-500/25 text-white"
          : onSelect
            ? "border-violet-400/60 bg-white/2 text-zinc-100 hover:bg-violet-500/15 hover:border-violet-400 cursor-pointer"
            : "border-white/20 bg-white/2 text-zinc-300"
    }`}
      onClick={() => onSelect && onSelect(skill.id as SkillId)}
    >
      <skill.icon
        className="size-5.5 shrink-0"
        color={skill.color}
        aria-hidden="true"
      />

      {skill.name}
    </span>
  );
}
