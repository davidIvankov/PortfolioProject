type ConnectorOrientation = "horizontal" | "vertical";
type ConnectorColor = "violet" | "teal";
type ArrowDirection = "left" | "right" | "up" | "down";

type ConnectorProps = {
  orientation: ConnectorOrientation;
  arrowHeadStart?: boolean;
  arrowHeadEnd?: boolean;
  dashed?: boolean;
  color?: ConnectorColor;
  text?: string;
};

const arrowColorClassNames: Record<
  ConnectorColor,
  Record<ArrowDirection, string>
> = {
  violet: {
    left: "border-r-violet-400",
    right: "border-l-violet-400",
    up: "border-b-violet-400",
    down: "border-t-violet-400",
  },
  teal: {
    left: "border-r-teal-400",
    right: "border-l-teal-400",
    up: "border-b-teal-400",
    down: "border-t-teal-400",
  },
};

const lineColorClassNames: Record<
  ConnectorColor,
  { solid: string; dashed: string }
> = {
  violet: {
    solid: "bg-violet-400",
    dashed: "border-violet-400",
  },
  teal: {
    solid: "bg-teal-400",
    dashed: "border-teal-400",
  },
};

const labelColorClassNames: Record<ConnectorColor, string> = {
  violet: "text-violet-300",
  teal: "text-teal-300",
};

function ArrowHead({
  direction,
  color,
}: {
  direction: ArrowDirection;
  color: ConnectorColor;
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
      className={`size-0 shrink-0 ${directionClassName} ${arrowColorClassNames[color][direction]}`}
    />
  );
}

export default function Connector({
  orientation,
  arrowHeadStart = false,
  arrowHeadEnd = false,
  dashed = false,
  color = "violet",
  text,
}: ConnectorProps) {
  const isHorizontal = orientation === "horizontal";
  const startDirection = isHorizontal ? "left" : "up";
  const endDirection = isHorizontal ? "right" : "down";
  const lineColor = lineColorClassNames[color];

  const lineClassName = isHorizontal
    ? dashed
      ? `flex-1 border-t-2 border-dashed ${lineColor.dashed}`
      : `h-0.5 flex-1 ${lineColor.solid}`
    : dashed
      ? `h-10 border-l-2 border-dashed ${lineColor.dashed}`
      : `h-10 w-0.5 ${lineColor.solid}`;

  return (
    <div
      className={
        isHorizontal
          ? "flex w-full flex-col"
          : "flex flex-col items-center"
      }
    >
      {text ? (
        <p
          className={`mb-1.5 text-center text-xs font-medium tracking-wide ${labelColorClassNames[color]}`}
        >
          {text}
        </p>
      ) : null}

      <div
        aria-hidden="true"
        className={
          isHorizontal
            ? "flex w-full items-center"
            : "flex flex-col items-center"
        }
      >
        {arrowHeadStart ? (
          <ArrowHead direction={startDirection} color={color} />
        ) : null}
        <span className={lineClassName} />
        {arrowHeadEnd ? (
          <ArrowHead direction={endDirection} color={color} />
        ) : null}
      </div>
    </div>
  );
}
