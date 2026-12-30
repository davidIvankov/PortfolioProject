import CaseStudyHero from "./components/caseStudyHero";
import Overview from "./components/overview";
import { projects } from "@/app/data/projects";
import { FeaturedProject } from "@/app/types/project";
import { Section } from "@/app/types/sections";
import FloatingNav from "@/app/components/layout/floatingNav";

const caseStudySections: Section[] = [{ id: "overview", label: "Overview" }];

export default function CollabPlanPage() {
  const project = projects.find(
    (project) => project.id === "collabplan",
  ) as FeaturedProject;

  return (
    <>
      <FloatingNav sections={caseStudySections} />
      <main>
        <CaseStudyHero project={project} sections={caseStudySections} />
        <Overview />
      </main>
    </>
  );
}
