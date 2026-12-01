import FloatingNav from "./components/layout/FloatingNav";
import Hero from "./components/layout/hero";
import FeaturedWork from "./components/projects/featuredWork";

const skillGroups = [
  {
    title: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Product",
    items: ["SaaS UX", "Case studies", "Landing pages", "User flows"],
  },
  {
    title: "Workflow",
    items: [
      "AI-assisted development",
      "Code review",
      "Deployment",
      "SEO basics",
    ],
  },
];

export default function Home() {
  return (
    <>
      <FloatingNav />
      <main className="flex-1 w-full">
        <Hero />

        <FeaturedWork />

        <section
          id="skills"
          aria-labelledby="skills-heading"
          className="mb-20 sm:mb-28 min-h-screen"
        >
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Skills
          </h2>
          <dl className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-8">
            {skillGroups.map((group) => (
              <div key={group.title}>
                <dt className="text-xs font-semibold uppercase tracking-wider text-foreground/60 sm:text-sm">
                  {group.title}
                </dt>
                <dd className="mt-2">
                  <ul className="space-y-1 text-base text-foreground/80">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="scroll-mt-16 min-h-screen"
        >
          <h2
            id="contact-heading"
            className="text-2xl font-semibold tracking-tight sm:text-3xl"
          >
            Interested in working together?
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-foreground/80 sm:text-lg">
            I am looking for web development opportunities where I can build
            clean, useful, production-ready interfaces.
          </p>
          <a
            href="mailto:your.email@example.com"
            className="mt-6 inline-flex items-center justify-center rounded-md bg-foreground px-5 py-3 text-sm font-medium text-background sm:text-base"
          >
            your.email@example.com
          </a>
        </section>
      </main>
      <footer className="mt-auto bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
        <p className="text-center text-sm text-foreground/60 py-4 px-6">
          © 2026 David Ivankov.{" "}
          <span className="block sm:inline">
            Built with Next.js, TypeScript, and Tailwind CSS.
          </span>
        </p>
      </footer>
    </>
  );
}
