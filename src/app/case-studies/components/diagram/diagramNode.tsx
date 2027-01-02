import { DiagramNodeElement } from "./diagramTypes";

export default function DiagramNode({
  icon: Icon,
  title,
  subtitle,
  highlighted = false,
  wrapSubtitle = false,
}: DiagramNodeElement & { wrapSubtitle?: boolean }) {
  return (
    <div
      className={`flex w-full flex-col items-center justify-center gap-1.5 rounded-2xl border px-2 py-4 text-center sm:gap-2 sm:px-4 sm:py-5 ${
        highlighted
          ? "border-violet-400 bg-violet-500/15 shadow-[0_0_28px_rgba(139,92,246,0.28)]"
          : "border-[#3f3b4d] bg-[#181722]"
      }`}
    >
      <Icon
        className="size-5 shrink-0 text-violet-400 sm:size-6"
        aria-hidden="true"
      />
      <p className="text-sm font-semibold tracking-tight text-white sm:text-base">
        {title}
      </p>
      <p
        className={`text-xs text-zinc-400 sm:text-sm ${
          wrapSubtitle ? "" : "lg:whitespace-nowrap"
        }`}
      >
        {subtitle}
      </p>
    </div>
  );
}
