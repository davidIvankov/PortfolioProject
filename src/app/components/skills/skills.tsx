"use client";
import RevealOnScroll from "@/components/ui/revealOnScroll";

export default function Skills() {
  return (
    <section
      id="skills"
      className="mx-auto flex w-full max-w-7xl gap-6 flex-col
      items-start
       py-12
       px-4
       sm:px-12
       lg:items-center
       "
    >
      <div
        className="flex flex-col gap-2  sm:w-1/2
       lg:gap-0 lg:pt-20 sm:pt-20"
      ></div>
      <p
        className="bg-linear-to-r
        from-indigo-500 via-indigo-400 to-violet-300
        bg-clip-text text-transparent
        text-sm font-semibold uppercase tracking-widest"
      >
        WHAT I DO
      </p>
      <RevealOnScroll>
        <h2 className="mt-2 text-4xl pb-6 font-semibold leading-tight tracking-tighter lg:text-6xl sm:text-5xl sm:pb-4">
          Skills
          <span className="text-indigo-500">.</span>
        </h2>
        <h3 className="text-xl font-light leading-relaxed tracking-wide opacity-70 lg:text-2xl">
          Tap a highlighted skill to see where I used it.
        </h3>
      </RevealOnScroll>
      <div className="flex flex-col gap-4 w-full">
        {hobbies.map((hobby) => (
          <div
            key={hobby.name}
            className="flex flex-col items-center justify-center
        rounded-2xl border border-white/10
        bg-[#1D1B28] p-4  md:py-6 lg:py-8"
          >
            <p className="text-4xl font-light leading-relaxed tracking-wide lg:text-5xl">
              {hobby.icon}
            </p>
            <p className="text-lg font-light leading-relaxed tracking-wide lg:text-xl">
              {hobby.name}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
