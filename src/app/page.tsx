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
