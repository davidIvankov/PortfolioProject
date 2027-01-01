import ArchitectureDiagram from "./architectureDiagram";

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
        <div className="mb-10 sm:mb-12">
          <p className="bg-linear-to-r from-indigo-400 via-violet-300 to-violet-200 bg-clip-text text-sm font-semibold uppercase tracking-widest text-transparent">
            Engineering
          </p>

          <h2
            id="engineering-heading"
            className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl"
          >
            System architecture
            <span className="text-violet-400">.</span>
          </h2>
        </div>

        <ArchitectureDiagram />
      </div>
    </section>
  );
}
