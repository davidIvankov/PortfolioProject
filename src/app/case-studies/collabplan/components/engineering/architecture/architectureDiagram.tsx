import { Database, Monitor, Server, Sparkles } from "lucide-react";
import DiagramContainer from "@/app/case-studies/components/diagram/diagramContainer";
import Connector from "@/app/case-studies/components/diagram/diagramConnectors";
import DiagramNode from "@/app/case-studies/components/diagram/diagramNode";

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

function HorizontalServiceBranch() {
  return (
    /*
      This cell is as tall as the stacked Database + AI column.
      Those nodes sit in equal halves, so their centres are at 25% and 75%.
      The Node.js node is centred, so the stem leaves at 50%.
    */
    <div className="relative h-full min-h-44 w-full" aria-hidden="true">
      <span className="absolute top-1/2 left-0 h-0.5 w-1/2 -translate-y-1/2 bg-violet-400" />

      {/* Top elbow: down from the split, then right into PostgreSQL. */}
      <span className="absolute top-1/4 left-1/2 h-1/4 w-1/2 rounded-tl-xl border-t-2 border-l-2 border-violet-400" />

      {/* Bottom elbow: down from the split, then right into Cohere. */}
      <span className="absolute top-1/2 left-1/2 h-1/4 w-1/2 rounded-bl-xl border-b-2 border-l-2 border-violet-400" />
    </div>
  );
}

function VerticalServiceBranch() {
  return (
    /*
      The two destination nodes share a 2-column row with no gap.
      Their centres therefore sit at 25% and 75% of this connector.
    */
    <div className="relative h-12 w-full" aria-hidden="true">
      <span className="absolute top-0 left-1/2 h-6 w-0.5 -translate-x-1/2 bg-violet-400" />

      <span className="absolute top-6 left-1/4 h-6 w-1/4 rounded-tl-xl border-t-2 border-l-2 border-violet-400" />
      <span className="absolute top-6 left-1/2 h-6 w-1/4 rounded-tr-xl border-t-2 border-r-2 border-violet-400" />
    </div>
  );
}

function ServiceBranchConnector({
  orientation,
}: {
  orientation: "horizontal" | "vertical";
}) {
  if (orientation === "vertical") {
    return <VerticalServiceBranch />;
  }

  return <HorizontalServiceBranch />;
}

export default function ArchitectureDiagram() {
  return (
    <DiagramContainer>
      {/*
        Mobile and tablet stay vertical so the nodes keep a readable size.
        The five-column desktop grid starts at lg, where the node labels fit.
      */}
      <div className="flex flex-col items-center lg:hidden">
        <div className="w-full max-w-56">
          <DiagramNode {...frontendNode} />
        </div>

        <div className="flex items-start justify-center gap-10 py-3 sm:gap-14">
          <Connector
            orientation="vertical"
            arrowHeadStart
            arrowHeadEnd
            text="tRPC"
          />
          <Connector
            orientation="vertical"
            arrowHeadStart
            dashed
            color="teal"
            text="SSE signal"
          />
        </div>

        <div className="w-full max-w-56">
          <DiagramNode {...backendNode} />
        </div>

        <ServiceBranchConnector orientation="vertical" />

        {/* No gap: padding on each cell keeps the node centres at 25% and 75%. */}
        <div className="grid w-full grid-cols-2">
          <div className="px-1.5 sm:px-2">
            <DiagramNode {...databaseNode} />
          </div>
          <div className="px-1.5 sm:px-2">
            <DiagramNode {...aiNode} />
          </div>
        </div>
      </div>

      <div className="hidden lg:grid lg:grid-cols-[minmax(11.5rem,1fr)_minmax(6.5rem,0.85fr)_minmax(11.5rem,1fr)_minmax(4rem,0.55fr)_minmax(11.5rem,1fr)] lg:grid-rows-2 lg:gap-y-6">
        {/* Frontend and backend span both rows so they sit on the vertical centre. */}
        <div className="col-start-1 row-span-2 flex min-w-0 items-center">
          <DiagramNode {...frontendNode} />
        </div>

        <div className="col-start-2 row-span-2 min-w-0">
          <div className="flex h-full w-full flex-col items-stretch justify-center gap-6 px-1">
            <Connector
              orientation="horizontal"
              arrowHeadStart
              arrowHeadEnd
              text="tRPC"
            />
            <Connector
              orientation="horizontal"
              arrowHeadStart
              dashed
              color="teal"
              text="SSE signal"
            />
          </div>
        </div>

        <div className="col-start-3 row-span-2 flex min-w-0 items-center">
          <DiagramNode {...backendNode} />
        </div>

        <div className="col-start-4 row-span-2 min-w-0">
          <ServiceBranchConnector orientation="horizontal" />
        </div>

        {/* Equal rows place the right-hand node centres at 25% and 75%. */}
        <div className="col-start-5 row-span-2 grid min-w-0 grid-rows-2 gap-6">
          <div className="flex items-center">
            <DiagramNode {...databaseNode} />
          </div>
          <div className="flex items-center">
            <DiagramNode {...aiNode} />
          </div>
        </div>
      </div>
    </DiagramContainer>
  );
}
