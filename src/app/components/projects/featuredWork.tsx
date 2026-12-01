import { projects } from "@/app/data/projects";
import ProjectCard from "./projectCard";

export default function FeaturedWork() {
  return (
    <section
      id="featured-work"
      aria-labelledby="featured-heading"
      className="mx-auto flex w-full max-w-7xl flex-col
    items-start gap-8
    px-4 py-12
    sm:px-12 sm:py-20
    lg:px-8 lg:py-24"
    >
      <div className="flex flex-col">
        <p
          className="bg-linear-to-r
        from-indigo-500 via-indigo-400 to-violet-300
        bg-clip-text text-transparent
        text-sm font-semibold uppercase tracking-widest"
        >
          Featured Work
        </p>

        <h2
          id="featured-heading"
          className="mt-4 text-4xl font-semibold leading-tight tracking-tighter lg:text-6xl
        "
        >
          Projects I&apos;ve built.
        </h2>

        <p className="mt-4 text-lg leading-relaxed text-muted-foreground lg:text-xl">
          A selection of my work, focused on solving real problems with
          practical, thoughtful solutions.
        </p>
      </div>

      <ul className="flex w-full flex-col gap-8">
        {projects.map((project) => (
          <li key={project.id}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </section>
  );
}
