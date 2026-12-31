import RevealOnScroll from "@/components/ui/revealOnScroll";

export default function ChallengeSolution() {
  return (
    <section id="overview" className="w-full bg-[#17161f]">
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-12 sm:py-20 lg:py-24">
        <RevealOnScroll className="mb-10 sm:mb-12">
          <p className="bg-linear-to-r from-indigo-400 via-violet-300 to-violet-200 bg-clip-text text-sm font-semibold uppercase tracking-widest text-transparent">
            Overview
          </p>

          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            The challenge & solution
          </h2>
        </RevealOnScroll>

        <div
          className="grid w-full grid-cols-1 gap-12
        lg:grid-cols-2 lg:gap-16"
        >
          <RevealOnScroll className="flex flex-col gap-4 border-b border-white/10 pb-12 lg:border-b-0 lg:pb-0">
            <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
              The challenge
            </h3>

            <p className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Coordinating work across time zones
            </p>

            <p className="leading-relaxed text-zinc-300 sm:text-lg">
              While working on a project with teammates across different time
              zones, I found it difficult to keep track of who was working on
              what. Without clear communication, two people could end up working
              on the same task.
            </p>

            <p className="leading-relaxed text-zinc-300 sm:text-lg">
              It was equally difficult to know when a teammate would finish a
              task that my own work depended on. I also struggled to estimate
              how much time to allocate to my own tasks.
            </p>
          </RevealOnScroll>

          <RevealOnScroll className="flex flex-col gap-4">
            <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
              The solution
            </h3>

            <p className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Making everyone’s work visible
            </p>

            <p className="leading-relaxed text-zinc-300 sm:text-lg">
              I built CollabPlan around a shared calendar where participants can
              claim tasks and schedule when they intend to work on them. Each
              task has a single assignee, and its scheduled start and end times
              are visible to the team.
            </p>

            <p className="leading-relaxed text-zinc-300 sm:text-lg">
              To help participants plan their time, I introduced AI-assisted
              duration estimates based on similar completed tasks and their
              actual recorded durations.
            </p>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
