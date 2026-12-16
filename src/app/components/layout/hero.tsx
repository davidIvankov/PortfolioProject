"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="mx-auto min-h-screen flex flex-col justify-center w-full max-w-7xl px-4 py-16 sm:px-12 sm:py-24 lg:px-8 "
    >
      <p className="text-xs font-medium uppercase tracking-wider mb-4 text-foreground/60 sm:text-sm ">
        Full-Stack Web Developer
      </p>
      <div className=" gap-y-12 mb-20 sm:mb-28  flex flex-col  lg:flex-row gap-x-12 bg:gap-y-12">
        <div className="flex flex-col items-start justify-start   w-full">
          <div className=" flex flex-col items-start justify-center margin-top-0">
            <h1
              id="hero-heading"
              className="text-5xl font-semibold [text-box:trim-both_cap_alphabetic] leading-none  tracking-tighter sm:text-7xl md:text-7xl "
            >
              Hi, I&apos;m David.
              <br />I build web applications.
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-foreground/80 sm:text-2xl lg:text-xl ">
              I build practical applications using Vue.js, Node.js, and
              TypeScript, with a focus on usability and solving real problems.
            </p>
          </div>
          <div>
            <div
              id="action-buttons"
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4"
            >
              <a
                href="#featured-work"
                className="inline-flex items-center justify-center rounded-md bg-foreground px-5 py-3 text-sm font-medium text-background sm:text-base"
              >
                View featured work
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-md border border-foreground/20 px-5 py-3 text-sm font-medium text-foreground sm:text-base"
              >
                Contact me
              </a>
            </div>
          </div>
        </div>
        <div className="group relative w-full min-w-0">
          <div
            aria-hidden="true"
            className="absolute -inset-4 rounded-[2.5rem] bg-indigo-500/30 blur-[120px] sm:-inset-10"
          />
          <div
            aria-hidden="true"
            className="absolute -inset-2 rounded-4xl bg-violet-400/20 blur-[60px] :-inset-4"
          />

          <div
            className="
      relative overflow-hidden rounded-2xl
      border border-white/20 bg-zinc-900
      shadow-[0_25px_80px_rgba(0,0,0,0.55)]
      p-3
      transition duration-300 ease-out
      group-hover:-translate-y-1 group-hover:scale-[1.01]
    "
          >
            <Image
              loading="eager"
              style={{
                borderRadius: "10px",
              }}
              src="/images/projects/collabplan/calendar.png"
              alt="CollabPlan calendar interface"
              width={1200}
              height={800}
              className="block w-full h-auto"
            />
          </div>

          <span
            className="
      absolute -top-4 right-4 rounded-full
      bg-indigo-500 px-4 py-1.5
      text-sm font-semibold text-white
      shadow-lg
    "
          >
            Featured
          </span>
        </div>
      </div>
    </section>
  );
}
