"use client";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  ChevronDown,
} from "lucide-react";
import { SiGithub } from "react-icons/si";
import ProjectCardSkills from "@/app/components/layout/projectCardSkills";
import { FeaturedProject } from "@/app/types/project";
import type { Section } from "@/app/types/sections";
import { Safari } from "@/components/ui/safari";
import { useRef } from "react";

type CaseStudyHeroProps = {
  project: FeaturedProject;
  sections: Section[];
};

export default function CaseStudyHero({
  project,
  sections,
}: CaseStudyHeroProps) {
  const detailsRef = useRef<HTMLDetailsElement>(null);

  return (
    <section
      id="hero"
      aria-labelledby="case-study-heading"
      className="relative isolate overflow-x-clip border-b border-white/10 bg-background"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-1/2 -z-10 h-56 w-[min(28rem,100%)] -translate-x-1/2 rounded-full bg-indigo-500/20 blur-[110px] sm:h-72 sm:w-[min(36rem,100%)] sm:blur-[130px] md:h-80 md:w-[min(42rem,100%)]"
      />

      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-12 sm:py-16 lg:py-20">
        <nav
          id="action-buttons"
          aria-label="Case study"
          className="mb-4 flex items-center justify-between gap-4 sm:mb-6"
        >
          <Link
            href="/#featured-work"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4 shrink-0" aria-hidden="true" />
            Back to projects
          </Link>

          <details ref={detailsRef} className="relative lg:hidden">
            <summary className="flex min-h-11 cursor-pointer list-none items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground [&::-webkit-details-marker]:hidden">
              Sections
              <ChevronDown className="size-4 shrink-0" aria-hidden="true" />
            </summary>
            <ul className="absolute right-0 z-20 mt-2 min-w-40 rounded-xl border border-white/10 bg-[#17161f] py-2 shadow-[0_12px_40px_rgba(0,0,0,0.35)]">
              {sections.map(({ id, label }) => (
                <li key={id}>
                  <a
                    onClick={(e) => {
                      detailsRef.current?.removeAttribute("open");
                    }}
                    href={`#${id}`}
                    className="flex min-h-11 items-center px-4 text-sm font-medium text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </details>

          <ul className="hidden items-center gap-1 lg:flex ">
            {sections.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="inline-flex min-h-11 items-center rounded-full px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="grid w-full grid-cols-1 items-center gap-10 sm:gap-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12 xl:gap-16">
          <div className="min-w-0">
            <p className="bg-linear-to-r from-indigo-400 via-violet-300 to-violet-200 bg-clip-text text-sm font-semibold uppercase tracking-widest text-transparent">
              Case Study
            </p>

            <div className="mt-4 flex items-center gap-3 sm:gap-4 md:gap-5">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 sm:size-14 md:size-16">
                <CalendarDays
                  className="size-6 text-white sm:size-7 md:size-8"
                  aria-hidden="true"
                />
              </div>
              <h1
                id="case-study-heading"
                className="text-4xl font-semibold tracking-tighter sm:text-5xl md:text-6xl xl:text-7xl"
              >
                {project?.title}
              </h1>
            </div>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-foreground/90 sm:mt-6 sm:max-w-xl sm:text-lg md:max-w-2xl">
              I built a collaborative planning app where teams claim tasks,
              schedule work and get AI-assisted duration estimates based on
              previously completed tasks.
            </p>

            <p className="mt-6 flex mb-6 flex-wrap items-baseline gap-x-3 gap-y-1 text-sm sm:text-base">
              <span className="text-muted-foreground">My role</span>
              <span className="font-semibold text-foreground">
                Full-stack developer
              </span>
            </p>

            <ProjectCardSkills project={project} />

            <div className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:w-fit sm:justify-start sm:gap-4">
              <a
                href={project.projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-3 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-500 sm:w-auto sm:px-6 sm:text-base"
              >
                Live demo
                <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/20 px-3 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-white/5 sm:w-auto sm:px-6 sm:text-base"
              >
                <SiGithub className="size-4 shrink-0" aria-hidden="true" />
                Source code
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>

          <figure className="relative w-full min-w-0">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rounded-[1.75rem] bg-indigo-500/25 blur-[60px] sm:-inset-6 sm:blur-[80px] md:-inset-8 md:blur-[100px]"
            />

            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#16161d] shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
              <Safari
                url={project.title}
                imageSrc={project.image}
                className="w-full h-auto"
              />
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
