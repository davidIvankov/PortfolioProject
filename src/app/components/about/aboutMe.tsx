import RevealOnScroll from "@/components/ui/revealOnScroll";
import Image from "next/image";

export default function AboutMe() {
  const hobbies = [
    {
      name: "Running",
      icon: "🏃",
    },
    {
      name: "Swimming",
      icon: "🏊",
    },
    {
      name: "Outdoors",
      icon: "🏔️",
    },
    {
      name: "Learning",
      icon: "📚",
    },
  ];
  return (
    <section
      id="about-me"
      className="mx-auto flex w-full max-w-7xl gap-6 flex-col
      items-start
       py-12
       px-4
       sm:px-12
       lg:items-center
       "
    >
      <div className="flex flex-col gap-2 border-b border-indigo-500/10 pb-0 sm:flex-row ">
        <div
          className="flex flex-col gap-2  sm:w-1/2
       lg:gap-0 lg:pt-20 sm:pt-20"
        >
          <p
            className="bg-linear-to-r
        from-indigo-500 via-indigo-400 to-violet-300
        bg-clip-text text-transparent
        text-sm font-semibold uppercase tracking-widest"
          >
            GET TO KNOW ME
          </p>
          <RevealOnScroll>
            <h2 className="mt-2 text-4xl pb-6 font-semibold leading-tight tracking-tighter lg:text-6xl sm:text-5xl sm:pb-4">
              About me
              <span className="text-indigo-500">.</span>
            </h2>
            <h3 className="text-xl font-light leading-relaxed tracking-wide opacity-70 lg:text-2xl">
              I&apos;m David, a web developer with a background in maritime
              studies, based in Essen, Germany.
            </h3>
            <div className="flex flex-col gap-2 pb-4 sm:py-4 sm:pb-24 lg:pb-0 ">
              <p className="text-lg font-light leading-relaxed tracking-wide lg:text-xl">
                I enjoy the challenges that come with programming and the
                satisfaction of building something from scratch.
              </p>
              <p className="text-lg font-light leading-relaxed tracking-wide lg:text-xl">
                When I&apos;m away from my keyboard, you&apos;ll usually find me
                running, swimming, hiking or reading.
              </p>
            </div>
          </RevealOnScroll>
        </div>
        <div className="relative flex items-end justify-center pt-6 sm:w-1/2">
          <div
            className="absolute bottom-6 h-56 w-56 rounded-full lg:h-80 lg:w-80 sm:h-60 sm:w-60
      bg-violet-500/30 blur-3xl"
          />

          <div
            className="absolute bottom-10 h-40 w-40 rounded-full sm:h-50 sm:w-50
      bg-indigo-500/25 blur-2xl lg:h-60 lg:w-60"
          />
          <RevealOnScroll className="relative z-10 w-full max-w-65  sm:max-w-80 lg:max-w-95">
            <Image
              src="/images/aboutMe/portrait.png"
              alt="Portrait of David"
              width={261}
              height={374}
              className="block h-auto w-full"
            />
          </RevealOnScroll>
        </div>
      </div>
      <div className="flex flex-col gap-4 w-full">
        <h3 className="text-2xl font-semibold leading-relaxed tracking-wide lg:text-3xl">
          Outside of coding<span className="text-indigo-500">.</span>
        </h3>
        <RevealOnScroll>
          <div className="grid w-full grid-cols-2 gap-4 sm:grid-cols-4">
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
        </RevealOnScroll>
      </div>
    </section>
  );
}
