import AboutMe from "./components/about/aboutMe";
import FloatingNav from "./components/layout/floatingNav";
import Footer from "./components/layout/footer";
import Hero from "./components/layout/hero";
import FeaturedWork from "./components/projects/featuredWork";
import Skills from "./components/skills/skills";
import Contact from "./components/contact/contact";
import { Sections } from "@/app/types/sections";

const sections: Sections = [
  { id: "featured-work", label: "Work" },
  { id: "about-me", label: "About Me" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export default function Home() {
  return (
    <>
      <FloatingNav sections={sections} mobileLayout="inline" />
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
