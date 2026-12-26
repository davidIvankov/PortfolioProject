import BackToTopLink from "./backToTopLink";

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

          <BackToTopLink />
        </div>
      </div>
    </footer>
  );
}
