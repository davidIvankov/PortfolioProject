import ArchitectureConnectors from "@/app/case-studies/components/architecture/architectureConnectors";
import ArchitectureNode from "@/app/case-studies/components/architecture/architectureNode";
import type { ArchitectureElement } from "@/app/case-studies/types/architectureElement";
import { Server } from "lucide-react";

const architectureElements: ArchitectureElement[] = [
  {
    icon: Server,
    title: "Node.js",
    subtitle: "Express API",
  },
];

export default function ArchitectureDiagram() {
  return (
    <div>
      <ArchitectureNode {...architectureElements[0]} />
      <ArchitectureConnectors />
    </div>
  );
}
