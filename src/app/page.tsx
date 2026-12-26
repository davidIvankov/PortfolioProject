import AboutMe from "./components/about/aboutMe";
import FloatingNav from "./components/layout/FloatingNav";
import Footer from "./components/layout/footer";
import Hero from "./components/layout/hero";
import FeaturedWork from "./components/projects/featuredWork";
import Skills from "./components/skills/skills";
import Contact from "./components/contact/contact";

export default function Home() {
  return (
    <>
      <FloatingNav />
      <main className="flex-1 w-full">
        <Hero />
        <FeaturedWork />

        <AboutMe></AboutMe>

        <Skills />

        <Contact />
      </main>
      <Footer />
    </>
  );
}
