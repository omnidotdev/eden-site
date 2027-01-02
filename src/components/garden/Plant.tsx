import Bloom from "./Bloom";

import type { Check } from "./checks";

const SEGMENTS = 4;

interface StemProps extends Pick<Check, "tone"> {
  segment: number;
  /** Length of one segment. */
  length: number;
}

/**
 * One stretch of stem holding the next, so a wilting plant bends along its
 * length instead of tipping at a hinge.
 */
const Stem = ({ tone, segment, length }: StemProps) => {
  const size = 34 - segment * 5;
  const side = segment % 2 ? -1 : 1;
  const sweep = segment % 2 ? 1 : 0;
  const base = -length * 0.4;
  const isLast = segment === SEGMENTS - 1;

  return (
    <g transform={segment ? `translate(0 ${-length})` : undefined}>
      <g className={`bend bend-${segment}`}>
        <path d={`M0 0V${-length}`} className="stem" />

        {isLast ? (
          <g transform={`translate(0 ${4 - length})`}>
            <g className="bloom">
              <Bloom tone={tone} />
            </g>
          </g>
        ) : (
          <>
            <path
              className="leaf"
              d={`M0 ${base}A${size} ${size} 0 0 ${sweep} ${side * size} ${base - size}A${size} ${size} 0 0 ${sweep} 0 ${base}Z`}
            />
            <Stem tone={tone} segment={segment + 1} length={length} />
          </>
        )}
      </g>
    </g>
  );
};

const Plant = ({ tone, height }: Pick<Check, "tone" | "height">) => (
  <svg className="plant" viewBox="-90 -300 180 304" aria-hidden="true">
    <Stem tone={tone} segment={0} length={height / SEGMENTS} />
  </svg>
);

export default Plant;
