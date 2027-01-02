import {
  ArrowUpRight,
  Inbox,
  Radio,
  Scale,
  type LucideIcon,
} from "lucide-react";
import DiagramContainer from "@/app/case-studies/components/diagram/diagramContainer";

type CommunicationStep = {
  icon: LucideIcon;
  iconClassName: string;
  title: string;
  direction: string;
};

const communicationSteps: CommunicationStep[] = [
  {
    icon: Radio,
    iconClassName: "text-teal-400",
    title: "SSE signal",
    direction: "Server → Browser",
  },
  {
    icon: ArrowUpRight,
    iconClassName: "text-violet-400",
    title: "Fetch invitations via tRPC",
    direction: "Browser → Server",
  },
  {
    icon: Inbox,
    iconClassName: "text-violet-400",
    title: "Updated invitation list",
    direction: "Server → Browser",
  },
];

export default function RealTimeUpdates() {
  return (
    <div className="mt-12 sm:mt-16 ">
      <div className="mb-6 sm:mb-8">
        <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Real-time updates
          <span className="text-violet-400">.</span>
        </h3>
        <p className="mt-3 leading-relaxed text-zinc-300 sm:text-lg">
          When a teammate sends an invitation, it appears in CollabPlan without
          a page refresh.
        </p>
      </div>

      {/*
        Mobile keeps the original reading order. From md, the explanation and
        trade-off share the left column while the flow stays on the right.
      */}
      <div className="md:grid md:grid-cols-2 md:items-start md:gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
        <div className="mb-6 min-w-0 sm:mb-8 md:col-start-1 md:row-start-1 md:mb-0">
          <h4 className="text-lg font-semibold tracking-tight sm:text-xl">
            Why Server-Sent Events?
          </h4>
          <p className="mt-3 leading-relaxed text-zinc-300">
            The browser already handles user actions through tRPC. For real-time
            updates, the server only needed to signal changes. SSE provided
            one-way communication without repeated polling or the added
            complexity of WebSockets.
          </p>
        </div>

        <div className="min-w-0 md:col-start-2 md:row-span-2 md:row-start-1 lg:self-center">
          <DiagramContainer>
            <p className="text-xs font-semibold uppercase tracking-widest text-violet-300">
              When an invitation arrives
            </p>

            <ol className="mt-4 list-none divide-y divide-white/10">
              {communicationSteps.map((step) => {
                const Icon = step.icon;

                return (
                  <li
                    key={step.title}
                    className="flex items-center gap-3 py-4 first:pt-0 last:pb-0"
                  >
                    <Icon
                      className={`size-8 shrink-0 ${step.iconClassName}`}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="font-semibold text-white">{step.title}</p>
                      <p className="mt-1 text-sm text-zinc-400">
                        {step.direction}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </DiagramContainer>
        </div>

        <div className="mt-8 min-w-0 md:col-start-1 md:row-start-2 lg:mt-10">
          <div className="flex items-center gap-2">
            <Scale
              className="size-4 shrink-0 text-violet-400"
              aria-hidden="true"
            />
            <h4 className="text-lg font-semibold tracking-tight sm:text-xl">
              The trade-off
            </h4>
          </div>

          <p className="mt-3 leading-relaxed text-zinc-300">
            I reused the same query that loads invitations when the page opens.
            Each update costs one extra request.
          </p>
        </div>
      </div>
    </div>
  );
}
