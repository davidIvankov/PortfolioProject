function ArrowHead({
  direction,
  colorClassName,
}: {
  direction: "left" | "right" | "up" | "down";
  colorClassName: string;
}) {
  const directionClassName = {
    left: "border-y-[5px] border-r-[7px] border-y-transparent",
    right: "border-y-[5px] border-l-[7px] border-y-transparent",
    up: "border-x-[5px] border-b-[7px] border-x-transparent",
    down: "border-x-[5px] border-t-[7px] border-x-transparent",
  }[direction];

  return (
    <span
      aria-hidden="true"
      className={`size-0 shrink-0 ${directionClassName} ${colorClassName}`}
    />
  );
}

function HorizontalClientServerConnectors() {
  return (
    <div className="flex h-full w-full flex-col items-stretch justify-center gap-6 px-1">
      <div>
        <p className="mb-1.5 text-center text-xs font-medium tracking-wide text-violet-300">
          tRPC
        </p>
        {/* Solid bidirectional line: Vue 3 and Node.js both send requests. */}
        <div className="flex items-center">
          <ArrowHead direction="left" colorClassName="border-r-violet-400" />
          <span className="h-0.5 flex-1 bg-violet-400" />
          <ArrowHead direction="right" colorClassName="border-l-violet-400" />
        </div>
      </div>

      <div>
        {/* Dashed line points left, from Node.js back to Vue 3. */}
        <div className="flex items-center">
          <ArrowHead direction="left" colorClassName="border-r-teal-400" />
          <span className="flex-1 border-t-2 border-dashed border-teal-400" />
        </div>
        <p className="mt-1.5 text-center text-xs font-medium tracking-wide text-teal-300">
          SSE signal
        </p>
      </div>
    </div>
  );
}

function VerticalClientServerConnectors() {
  return (
    <div className="flex items-start justify-center gap-10 py-3 sm:gap-14">
      <div className="flex flex-col items-center">
        <p className="mb-1.5 text-xs font-medium tracking-wide text-violet-300">
          tRPC
        </p>
        {/* Vertical bidirectional line between the stacked Vue and Node nodes. */}
        <ArrowHead direction="up" colorClassName="border-b-violet-400" />
        <span className="h-10 w-0.5 bg-violet-400" />
        <ArrowHead direction="down" colorClassName="border-t-violet-400" />
      </div>

      <div className="flex flex-col items-center">
        <p className="mb-1.5 text-xs font-medium tracking-wide text-teal-300">
          SSE signal
        </p>
        {/* SSE still travels from Node.js toward Vue, so the arrow points up. */}
        <ArrowHead direction="up" colorClassName="border-b-teal-400" />
        <span className="h-10 border-l-2 border-dashed border-teal-400" />
      </div>
    </div>
  );
}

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

export function ClientServerConnectors({
  orientation,
}: {
  orientation: "horizontal" | "vertical";
}) {
  if (orientation === "vertical") {
    return <VerticalClientServerConnectors />;
  }

  return <HorizontalClientServerConnectors />;
}

export function ServiceBranchConnector({
  orientation,
}: {
  orientation: "horizontal" | "vertical";
}) {
  if (orientation === "vertical") {
    return <VerticalServiceBranch />;
  }

  return <HorizontalServiceBranch />;
}
