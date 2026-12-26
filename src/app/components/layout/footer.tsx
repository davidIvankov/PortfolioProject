import { ArrowUp } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden">
      {/* Background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/2
          -z-10 h-48 w-96 -translate-x-1/2 rounded-full
          bg-violet-600/25 blur-[100px]"
      />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-12 lg:px-8">
        {/* Gradient divider */}
        <div
          aria-hidden="true"
          className="h-px w-full bg-linear-to-r
            from-transparent via-violet-400/70 to-transparent"
        />

        <div
          className="flex flex-col items-center justify-between
            gap-4 py-8 text-center text-sm text-zinc-400
            lg:flex-row lg:py-10"
        >
          <p>© {new Date().getFullYear()} David Ivankov</p>

          <p className="text-xs sm:text-sm">
            Built with <span className="text-violet-300">Next.js</span>,{" "}
            <span className="text-violet-300">TypeScript</span> &amp;{" "}
            <span className="text-violet-300">Tailwind CSS</span>
          </p>

          <Link
            href="#top"
            id="back-to-top"
            className="group flex items-center gap-2
              text-zinc-200 transition-colors duration-300
              hover:text-violet-300"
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
          </Link>
        </div>
      </div>
    </footer>
  );
}
