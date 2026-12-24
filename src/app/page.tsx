import AboutMe from "./components/about/aboutMe";
import FloatingNav from "./components/layout/FloatingNav";
import Hero from "./components/layout/hero";
import FeaturedWork from "./components/projects/featuredWork";
import Skills from "./components/skills/skills";

export default function Home() {
  return (
    <>
      <FloatingNav />
      <main className="flex-1 w-full">
        <Hero />
        <FeaturedWork />

        <AboutMe></AboutMe>

        <Skills />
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
