import Image from "next/image";
import { CalendarDays, ListChecks, Sparkles } from "lucide-react";
import RevealOnScroll from "@/components/ui/revealOnScroll";
import { Feature } from "../../types/feature";

const features: Feature[] = [
  {
    icon: ListChecks,
    title: "Task ownership & booking",
    description:
      "Claim a task and choose a start time. CollabPlan calculates the end time based on the task's estimated duration.",
    src: "/images/projects/collabplan/task-booking.webp",
    width: 342,
    height: 579,
    alt: "Scheduling a password reset task in CollabPlan",
  },
  {
    icon: CalendarDays,
    title: "Shared calendar",
    description:
      "See when teammates are working on their tasks and when related work is expected to be finished.",
    src: "/images/projects/collabplan/shared-calendar.webp",
    width: 1186,
    height: 587,
    alt: "Shared calendar displaying overlapping scheduled tasks",
  },
  {
    icon: Sparkles,
    title: "AI-assisted estimates",
    description:
      "Get a suggested duration range based on the task description, project context and similar completed tasks.",
    src: "/images/projects/collabplan/ai-estimation.webp",
    width: 764,
    height: 665,
    alt: "AI-generated task duration estimate of 120 to 150 minutes",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="relative isolate w-full overflow-x-clip bg-background"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-1/2 -z-10 h-56 w-[min(28rem,100%)] -translate-x-1/2 rounded-full bg-indigo-500/20 blur-[110px] sm:h-72 sm:w-[min(36rem,100%)] sm:blur-[130px] md:h-80 md:w-[min(42rem,100%)]"
      />
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-12 sm:py-20 lg:py-24">
        <RevealOnScroll className="mb-10 sm:mb-12">
          <p className="bg-linear-to-r from-indigo-400 via-violet-300 to-violet-200 bg-clip-text text-sm font-semibold uppercase tracking-widest text-transparent">
            Features
          </p>

          <h2
            id="features-heading"
            className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl"
          >
            How CollabPlan works.
          </h2>
        </RevealOnScroll>

        <div className="flex flex-col xl:grid xl:grid-cols-3 xl:grid-rows-[auto_auto_auto]">
          {features.map((feature) => {
            const Icon = feature.icon;
            const isPortrait = feature.height > feature.width;

            return (
              <RevealOnScroll
                key={feature.title}
                className="border-b border-white/10 last:border-b-0 last:[&>article]:pb-0 xl:row-span-3 xl:grid xl:grid-rows-subgrid xl:border-b-0 xl:border-l xl:border-white/10 xl:px-8 xl:first:border-l-0 xl:first:pl-0 xl:last:pr-0"
              >
                <article className="flex flex-col gap-4 py-10 md:grid md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:items-center md:gap-8 md:py-10 xl:row-span-3 xl:grid-cols-1 xl:grid-rows-subgrid xl:items-start xl:gap-4 xl:py-0">
                  <div className="flex min-w-0 flex-col gap-4 xl:row-span-2 xl:grid xl:grid-rows-subgrid">
                    <div className="flex items-center gap-3">
                      <Icon
                        className="size-5 shrink-0 text-indigo-400"
                        aria-hidden="true"
                      />
                      <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                        {feature.title}
                      </h3>
                    </div>

                    <p className="leading-relaxed text-zinc-300 sm:text-lg lg:mb-4">
                      {feature.description}
                    </p>
                  </div>

                  <figure
                    className={`relative mx-auto w-full min-w-0 ${
                      isPortrait ? "max-w-60 md:max-w-55 xl:max-w-50" : ""
                    }`}
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-3 rounded-[1.75rem] bg-indigo-500/25 blur-[60px] sm:-inset-6 sm:blur-[80px] md:-inset-8 md:blur-[100px]"
                    />
                    <Image
                      src={feature.src}
                      alt={feature.alt}
                      width={feature.width}
                      height={feature.height}
                      sizes={
                        isPortrait
                          ? "(max-width: 767px) 240px, (max-width: 1279px) 220px, 200px"
                          : "(max-width: 640px) calc(100vw - 2rem), (max-width: 767px) calc(100vw - 6rem), (max-width: 1279px) 50vw, 33vw"
                      }
                      className="relative h-auto w-full min-w-0 rounded-2xl border border-white/15"
                    />
                  </figure>
                </article>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
