import type { Check } from "./checks";

interface PetalsProps {
  count: number;
  radius: number;
  width: number;
  length: number;
  fill: string;
  offset?: number;
}

const Petals = ({
  count,
  radius,
  width,
  length,
  fill,
  offset = 0,
}: PetalsProps) =>
  Array.from({ length: count }, (_, i) => offset + (i * 360) / count).map(
    (angle) => (
      <ellipse
        key={angle}
        cx={0}
        cy={-radius}
        rx={width}
        ry={length}
        fill={fill}
        transform={`rotate(${angle})`}
      />
    ),
  );

/** Three berries on a branching stem. */
const Poppy = () => (
  <>
    <path
      className="bloom-stem"
      d="M0 40V0M0 26A26 26 0 0 0 26 0V-6M0 34A30 30 0 0 1 -30 4"
    />
    {[
      [0, -8, 13, 5],
      [26, -14, 11, 4],
      [-30, -3, 11, 4],
    ].map(([x, y, outer, inner]) => (
      <g key={x}>
        <circle cx={x} cy={y} r={outer} fill="#e2563f" />
        <circle cx={x} cy={y} r={inner} fill="#ffd9c4" />
      </g>
    ))}
  </>
);

/** A stack of square blossoms. */
const Cornflower = () =>
  [
    { y: 16, xs: [-27, -8, 11], fill: "#2f62a8" },
    { y: -3, xs: [-27, -8, 11], fill: "#4a80c6" },
    { y: -22, xs: [-17.5, 1.5], fill: "#6b9cdb" },
    { y: -41, xs: [-8], fill: "#8fb8e8" },
  ].map(({ y, xs, fill }) =>
    xs.map((x) => (
      <rect
        key={`${x} ${y}`}
        x={x}
        y={y}
        width={16}
        height={16}
        rx={4}
        fill={fill}
      />
    )),
  );

/** Soft petals around a bun. */
const Marigold = () => (
  <>
    <Petals count={12} radius={22} width={7} length={14} fill="#f0c98a" />
    <circle r={20} fill="#d98f3d" />
    <path d="M-20 0A20 20 0 0 1 20 0Z" fill="#eaa957" />
    <g fill="#fff3da">
      <circle cx={-8} cy={-8} r={2} />
      <circle cx={1} cy={-12} r={2} />
      <circle cx={9} cy={-7} r={2} />
    </g>
  </>
);

const Sunflower = () => (
  <>
    <Petals count={16} radius={32} width={7} length={17} fill="#f2b51d" />
    <Petals
      count={16}
      radius={28}
      width={6}
      length={14}
      fill="#ffd048"
      offset={11.25}
    />
    <circle r={22} fill="#6d3f1e" />
    <g fill="none" stroke="#a3672f" strokeWidth={3}>
      <circle r={15} strokeDasharray="3 4" />
      <circle r={7} strokeDasharray="2 3" />
    </g>
  </>
);

const BLOOMS = {
  poppy: Poppy,
  cornflower: Cornflower,
  marigold: Marigold,
  sunflower: Sunflower,
};

/**
 * A flower head drawn around the origin, so a plant and its packet share it.
 */
const Bloom = ({ tone }: Pick<Check, "tone">) => {
  const Flower = BLOOMS[tone];

  return <Flower />;
};

export default Bloom;
