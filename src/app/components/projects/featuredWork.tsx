import { projects } from "@/app/data/projects";
import ProjectCard from "./projectCard";
import RevealOnScroll from "@/components/ui/revealOnScroll";

export default function FeaturedWork() {
  return (
    <section
      id="featured-work"
      aria-labelledby="featured-heading"
      className="w-full pb-12
     bg-[#151321]
  bg-[radial-gradient(ellipse_at_0%_0%,#221B3A_0%,transparent_60%),radial-gradient(ellipse_at_100%_100%,#1A2338_0%,transparent_60%)]"
    >
      <RevealOnScroll>
        <div
          className=" mx-auto flex w-full max-w-7xl flex-col
      items-start
       py-12
       px-4
       sm:px-12
       sm:py-20
       lg:py-12
       lg:gap-0"
        >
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
      </RevealOnScroll>
      <ul className="flex mx-auto max-w-7xl flex-col gap-8 px-4 sm:px-12">
        {projects
          .filter((project) => project.featured)
          .map((project) => (
            <RevealOnScroll key={project.id}>
              <li>
                <ProjectCard project={project} />
              </li>
            </RevealOnScroll>
          ))}
      </ul>
    </section>
  );
}
