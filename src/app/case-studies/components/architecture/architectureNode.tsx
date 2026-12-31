import type { ArchitectureElement } from "@/app/case-studies/types/architectureElement";

export default function ArchitectureNode({
  icon: Icon,
  title,
  subtitle,
  highlighted = false,
}: ArchitectureElement) {
  return (
    <div
      className={`flex flex-col max-w-60 items-center justify-center gap-2 rounded-2xl border px-5 py-4 text-center ${
        highlighted
          ? "border-violet-400 bg-violet-500/15"
          : "border-zinc-500/60 bg-transparent"
      }`}
    >
      <Icon
        className={`size-5 shrink-0 ${highlighted ? "text-violet-300" : "text-indigo-400"}`}
        aria-hidden="true"
      />
      <h3 className="text-base font-semibold tracking-tight">{title}</h3>
      <p className="text-sm text-muted-foreground">{subtitle}</p>
    </div>
  );
}
