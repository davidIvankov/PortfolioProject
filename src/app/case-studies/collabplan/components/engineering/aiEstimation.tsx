import {
  ArrowRight,
  Database,
  FileText,
  Grip,
  Sparkles,
  TriangleAlert,
} from "lucide-react";
import DiagramContainer from "@/app/case-studies/components/diagram/diagramContainer";
import Connector from "@/app/case-studies/components/diagram/diagramConnectors";
import DiagramNode from "@/app/case-studies/components/diagram/diagramNode";
import { DiagramNodeElement } from "@/app/case-studies/components/diagram/diagramTypes";

const estimationSteps: DiagramNodeElement[] = [
  {
    icon: FileText,
    title: "Task context",
    subtitle: "Task and project names and descriptions",
  },
  {
    icon: Grip,
    title: "Cohere Embed v4",
    subtitle: "Converts the text into a 512-dimensional vector",
  },
  {
    icon: Database,
    title: "PostgreSQL · pgvector",
    subtitle: "Finds up to five similar tasks",
  },
  {
    icon: Sparkles,
    title: "Cohere Command A",
    subtitle: "Suggests a range using estimated and actual durations",
    highlighted: true,
  },
];

function VerticalEstimationPipeline() {
  return (
    <ol className="flex list-none flex-col lg:hidden">
      {estimationSteps.map((step, index) => {
        const isLastStep = index === estimationSteps.length - 1;

        return (
          <li key={step.title} className="w-full md:mx-auto md:max-w-md">
            <DiagramNode {...step} />
            {/* The arrow stays in normal flow, so it follows each node's height. */}
            {isLastStep ? null : (
              <Connector orientation="vertical" arrowHeadEnd />
            )}
          </li>
        );
      })}
    </ol>
  );
}

function HorizontalEstimationPipeline() {
  return (
    /*
      Desktop uses a single row, like the architecture diagram.
      Each step keeps the same width, and the arrow sits in a fixed slot.
    */
    <ol className="hidden list-none lg:flex lg:items-stretch">
      {estimationSteps.map((step, index) => {
        const isLastStep = index === estimationSteps.length - 1;

        return (
          <li key={step.title} className="flex min-w-0 flex-1 items-stretch">
            <div className="min-w-0 flex-1 [&>div]:h-full">
              <DiagramNode {...step} wrapSubtitle />
            </div>
            <div className="flex w-12 shrink-0 items-center justify-center self-center px-1">
              {isLastStep ? null : (
                <Connector orientation="horizontal" arrowHeadEnd />
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export default function AiEstimation() {
  return (
    <div className="mt-12 sm:mt-16 ">
      <div className="mb-6 sm:mb-8">
        <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          AI-assisted estimation
          <span className="text-violet-400">.</span>
        </h3>
        <p className="mt-3 leading-relaxed text-zinc-300 sm:text-lg">
          CollabPlan uses similar completed tasks to suggest how long a new task
          might take.
        </p>
      </div>

      <DiagramContainer>
        {/*
          Mobile stays full width. Tablet keeps the vertical pipeline, but the
          nodes stay compact and centred like the architecture diagram.
        */}
        <VerticalEstimationPipeline />
        <HorizontalEstimationPipeline />

        <div className="mt-8 border-t border-white/10 pt-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
            Example
          </p>
          <div className="mt-3 flex items-center justify-between gap-2 md:mx-auto md:max-w-md lg:max-w-none">
            <p className="font-semibold whitespace-nowrap text-white">
              Password reset
            </p>
            <ArrowRight
              className="size-4 shrink-0 text-zinc-400"
              aria-hidden="true"
            />
            <p className="font-semibold whitespace-nowrap text-teal-300">
              120–150 min
            </p>
          </div>
        </div>
      </DiagramContainer>

      <div className="mt-8">
        <div className="flex items-center gap-2">
          <TriangleAlert
            className="size-4 shrink-0 text-amber-400"
            aria-hidden="true"
          />
          <h4 className="text-lg font-semibold tracking-tight sm:text-xl">
            Limitations & trade-offs
          </h4>
        </div>

        <p className="mt-3 leading-relaxed text-zinc-300">
          <strong className="font-semibold text-white">
            Estimate quality.
          </strong>{" "}
          With few similar tasks, the suggested range may be unreliable.
        </p>
        <p className="mt-3 leading-relaxed text-zinc-300">
          <strong className="font-semibold text-white">Data exposure.</strong>{" "}
          Task and project descriptions are shared with Cohere for processing.
        </p>
      </div>
    </div>
  );
}
