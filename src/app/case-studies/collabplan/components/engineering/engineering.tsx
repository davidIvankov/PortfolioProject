import ArchitectureDiagram from "./architectureDiagram";

export default function Engineering() {
  return (
    <section
      id="engineering"
      aria-labelledby="engineering-heading"
      className="relative isolate w-full overflow-x-clip bg-background"
    >
      <ArchitectureDiagram />
    </section>
  );
}
