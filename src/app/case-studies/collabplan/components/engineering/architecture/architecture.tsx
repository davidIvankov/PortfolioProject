import ArchitectureDiagram from "./architectureDiagram";

export default function Architecture() {
  return (
    <>
      <h2
        id="engineering-heading"
        className="mt-4 mb-10 text-3xl font-semibold tracking-tight sm:mb-12 sm:text-4xl lg:text-5xl"
      >
        System architecture
        <span className="text-violet-400">.</span>
      </h2>

      <ArchitectureDiagram />
    </>
  );
}
