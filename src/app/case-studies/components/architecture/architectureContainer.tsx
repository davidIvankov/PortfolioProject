import type { ReactNode } from "react";

export default function ArchitectureContainer({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="relative overflow-hidden rounded-[1.25rem] border border-[#383443] bg-[#13121B] px-4 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
      {/* Dotted field: a 1px radial dot repeated on an 18px grid. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.09)_1px,transparent_1px)] bg-size-[18px_18px]"
      />

      {/* Soft violet glow behind the centre of the diagram. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[38%] left-1/2 h-52 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/20 blur-[90px] sm:h-64 sm:w-96"
      />

      <div className="relative">{children}</div>
    </div>
  );
}
