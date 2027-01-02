import Architecture from "./architecture/architecture";
import AiEstimation from "./aiEstimation";
import RealTimeUpdates from "./realTimeUpdates";

export default function Engineering() {
  return (
    <section
      id="engineering"
      aria-labelledby="engineering-heading"
      className="relative isolate w-full overflow-x-clip bg-background"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-1/2 -z-10 h-56 w-[min(28rem,100%)] -translate-x-1/2 rounded-full bg-indigo-500/20 blur-[110px] sm:h-72 sm:w-[min(36rem,100%)] sm:blur-[130px] md:h-80 md:w-[min(42rem,100%)]"
      />

      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-12 sm:py-20 lg:py-24">
        <p className="bg-linear-to-r from-indigo-400 via-violet-300 to-violet-200 bg-clip-text text-sm font-semibold uppercase tracking-widest text-transparent">
          Engineering
        </p>

        <div className="border-b border-white/10 pb-12 sm:pb-16">
          <Architecture />
        </div>
        <div className="border-b border-white/10 pb-12 sm:pb-16">
          <AiEstimation />
        </div>
        <RealTimeUpdates />
      </div>
    </section>
  );
}
