"use client";
import Link from "next/link";
import { FeaturedProject } from "@/app/types/project";
import { Safari } from "@/components/ui/safari";
import { CalendarDays, Star, ExternalLink, FileText } from "lucide-react";
import { skillCategories, SkillId } from "@/app/data/skills";
import { useState } from "react";

export default function ProjectCard({ project }: { project: FeaturedProject }) {
  const [displayedSkill, setDisplayedSkill] = useState<SkillId[]>(
    project.skillIds.slice(0, 6),
  );
  return (
    <article
      className="relative isolate w-full overflow-hidden
  rounded-2xl border border-violet-400/20
  bg-[#141322]
  flex flex-col gap-4 lg:py-8 lg:px-12
  before:pointer-events-none before:absolute lg:flex-row-reverse"
    >
      <div
        className="
    relative z-10 mt-8  lg:mt-0 mb-0 sm:mt-10 mx-auto w-[90%] max-w-2xl lg:max-w-240     transform-[perspective(1000px)_rotateY(-8deg)_rotateZ(1.5deg)]
    transition-transform duration-500 ease-out
    lg:transform-[perspective(1100px)_rotateY(-9deg)_rotateX(5deg)_rotateZ(-3deg)]
    lg:hover:transform-[perspective(1100px)_rotateY(-4deg)_rotateX(2deg)_rotateZ(-1deg)]
    motion-reduce:transition-none
  "
      >
        {/* Broad purple glow */}
        <div
          aria-hidden="true"
          className="
      pointer-events-none absolute inset-0
      rounded-3xl bg-indigo-600/60
      blur-[65px]
    "
        />

        {/* Concentrated violet glow */}
        <div
          aria-hidden="true"
          className="
      pointer-events-none absolute inset-3
      rounded-2xl bg-violet-500/70
      blur-[25px]
    "
        />

        {/* Safari screenshot */}
        <div className="relative z-10 drop-shadow-[0_35px_45px_rgba(0,0,0,0.85)]">
          <Safari
            url={project.title}
            imageSrc={project.image}
            className="w-full h-auto"
          />
        </div>
      </div>
      <div className="flex flex-col gap-5 lg:h-full  px-5 lg:px-0 pb-6 pt-5 sm:px-7 lg:justify-center lg:w-2/3">
        {/* Project title and featured badge */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-indigo-600">
              <CalendarDays className="size-6 text-white" />
            </div>

            <h3 className="text-2xl font-bold tracking-tight text-white lg:text-4xl">
              {project.title}
            </h3>
          </div>

          <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-2 text-sm text-violet-200">
            <Star className="size-4" />
            Featured
          </span>
        </div>

        {/* Description */}
        <p className="text-base leading-relaxed text-slate-300 lg:text-lg">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2">
          {displayedSkill
            .map((skillId) => {
              const skillName = skillCategories
                .find((category) =>
                  category.skills.some((skill) => skill.id === skillId),
                )
                ?.skills.find((skill) => skill.id === skillId)?.name;
              return skillName;
            })
            .map((skillName) => (
              <span
                key={skillName}
                className="rounded-full bg-white/10 px-3 py-1.5 text-sm text-slate-200 lg:text-base"
              >
                {skillName}
              </span>
            ))}
          {project.skillIds.length > 6 && (
            <button
              onClick={() =>
                setDisplayedSkill(
                  displayedSkill.length > 6
                    ? displayedSkill.slice(0, 6)
                    : project.skillIds,
                )
              }
              className="rounded-full border border-slate-500/60 px-3 py-1.5 text-sm text-slate-200 lg:text-base hover:bg-white/10 transition-colors"
            >
              {displayedSkill.length > 6 ? "Show less" : "..."}
            </button>
          )}
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-3 pt-2">
          <a
            href="#"
            className="flex min-w-0 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-3 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-500"
          >
            View project
            <ExternalLink className="size-4 shrink-0" />
          </a>

          <Link
            href={`/case-studies/${project.id}`}
            className="flex min-w-0 items-center justify-center gap-2 rounded-xl border border-slate-500/60 px-3 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            Case study
            <FileText className="size-4 shrink-0" />
          </Link>
        </div>
      </div>
    </article>
  );
}
