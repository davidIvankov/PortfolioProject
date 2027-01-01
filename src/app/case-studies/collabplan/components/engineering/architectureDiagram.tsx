import { Database, Monitor, Server, Sparkles } from "lucide-react";
import ArchitectureContainer from "@/app/case-studies/components/architecture/architectureContainer";
import ArchitectureNode from "@/app/case-studies/components/architecture/architectureNode";
import {
  ClientServerConnectors,
  ServiceBranchConnector,
} from "./architectureConnectors";

const frontendNode = {
  icon: Monitor,
  title: "Vue 3",
  subtitle: "TypeScript client",
};

const backendNode = {
  icon: Server,
  title: "Node.js",
  subtitle: "Express API",
  highlighted: true,
};

const databaseNode = {
  icon: Database,
  title: "PostgreSQL",
  subtitle: "Kysely · pgvector",
};

const aiNode = {
  icon: Sparkles,
  title: "Cohere",
  subtitle: "Embed v4 · Command A",
};

export default function ArchitectureDiagram() {
  return (
    <ArchitectureContainer>
      {/*
        Mobile and tablet stay vertical so the nodes keep a readable size.
        The five-column desktop grid starts at lg, where the node labels fit.
      */}
      <div className="flex flex-col items-center lg:hidden">
        <div className="w-full max-w-56">
          <ArchitectureNode {...frontendNode} />
        </div>

        <ClientServerConnectors orientation="vertical" />

        <div className="w-full max-w-56">
          <ArchitectureNode {...backendNode} />
        </div>

        <ServiceBranchConnector orientation="vertical" />

        {/* No gap: padding on each cell keeps the node centres at 25% and 75%. */}
        <div className="grid w-full grid-cols-2">
          <div className="px-1.5 sm:px-2">
            <ArchitectureNode {...databaseNode} />
          </div>
          <div className="px-1.5 sm:px-2">
            <ArchitectureNode {...aiNode} />
          </div>
        </div>
      </div>

      <div className="hidden lg:grid lg:grid-cols-[minmax(11.5rem,1fr)_minmax(6.5rem,0.85fr)_minmax(11.5rem,1fr)_minmax(4rem,0.55fr)_minmax(11.5rem,1fr)] lg:grid-rows-2 lg:gap-y-6">
        {/* Frontend and backend span both rows so they sit on the vertical centre. */}
        <div className="col-start-1 row-span-2 flex min-w-0 items-center">
          <ArchitectureNode {...frontendNode} />
        </div>

        <div className="col-start-2 row-span-2 min-w-0">
          <ClientServerConnectors orientation="horizontal" />
        </div>

        <div className="col-start-3 row-span-2 flex min-w-0 items-center">
          <ArchitectureNode {...backendNode} />
        </div>

        <div className="col-start-4 row-span-2 min-w-0">
          <ServiceBranchConnector orientation="horizontal" />
        </div>

        {/* Equal rows place the right-hand node centres at 25% and 75%. */}
        <div className="col-start-5 row-span-2 grid min-w-0 grid-rows-2 gap-6">
          <div className="flex items-center">
            <ArchitectureNode {...databaseNode} />
          </div>
          <div className="flex items-center">
            <ArchitectureNode {...aiNode} />
          </div>
        </div>
      </div>

      <div className="mt-8 border-t border-white/10 pt-6 sm:mt-10 sm:pt-8">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:gap-10">
          <h3 className="shrink-0 text-base font-semibold tracking-tight text-teal-300 sm:text-lg">
            Why two paths?
          </h3>
          <p className="leading-relaxed text-zinc-300 sm:text-lg">
            I used Server-Sent Events (SSE) to tell the browser when something
            changed. Vue then fetches the latest invitations or notifications
            using the same tRPC queries it runs on page load.
          </p>
        </div>
      </div>
    </ArchitectureContainer>
  );
}
