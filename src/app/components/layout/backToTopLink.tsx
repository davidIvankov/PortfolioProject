"use client";

import { ArrowUp } from "lucide-react";

export default function BackToTopLink() {
  return (
    <a
      href="#hero"
      id="back-to-top"
      className="group flex items-center gap-2
        text-zinc-200 transition-colors duration-300
        hover:text-violet-300"
      onClick={() => {
        document.getElementById("hero")?.scrollIntoView();
      }}
    >
      Back to top
      <span
        className="flex size-9 items-center justify-center
          rounded-full border border-violet-400/70
          text-violet-300 transition-all duration-300
          group-hover:-translate-y-1
          group-hover:border-violet-300
          group-hover:bg-violet-500/15
          group-hover:shadow-[0_0_16px_rgba(139,92,246,0.3)]"
      >
        <ArrowUp size={18} aria-hidden="true" />
      </span>
    </a>
  );
}
