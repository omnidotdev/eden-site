import { Button } from "@omnidotdev/thornberry/button";
import { Fragment, useEffect, useRef } from "react";

import Bloom from "./Bloom";
import { CHECKS, THIRSTY, summarize } from "./checks";
import Plant from "./Plant";
import useGardenBed from "./useGardenBed";

import type { ReactNode } from "react";

const STATUS = {
  Binary: { seed: "Checking", up: "Installed", dry: "Not installed" },
  Env: { seed: "Checking", up: "Set", dry: "Not set" },
} as const;

const WATER_LABEL = {
  checking: "Checking",
  dry: `Set ${CHECKS[THIRSTY].name}`,
  watering: "Checking again",
  done: `All ${CHECKS.length} passed`,
} as const;

const DROPS = Array.from({ length: 9 }, (_, i) => ({
  left: `${14 + i * 5.4}%`,
  animationDelay: `${(i % 4) * 110}ms`,
}));

interface Props {
  /** Headline that sits in the sky above the bed. */
  children: ReactNode;
}

/**
 * The opening scene. Every dependency is a seed packet in a bed whose soil is
 * the terminal, and the plants do what `eden check` prints.
 */
const GardenBed = ({ children }: Props) => {
  const { plots, phase, plant, water } = useGardenBed();
  const replay = useRef<HTMLButtonElement>(null);

  const isDone = phase === "done";
  const isSettled = phase !== "checking";

  // The pressed button turns off, so hand keyboard focus to the next one
  useEffect(() => {
    if (isDone) replay.current?.focus({ preventScroll: true });
  }, [isDone]);

  return (
    <>
      <div className="sky">
        {children}

        <p id="bed-caption" className="bed-caption">
          Say a project needs these {CHECKS.length} things. Eden finds the one
          you don't have.
        </p>

        <ul className="bed" aria-labelledby="bed-caption">
          {CHECKS.map(({ name, type, tone, height }, i) => (
            <li key={name} className="plot" data-state={plots[i]}>
              <div className="plot-inner">
                <Plant tone={tone} height={height} />

                <div className="packet" data-tone={tone}>
                  <div className="flap" />
                  <svg viewBox="-60 -62 120 118" aria-hidden="true">
                    <Bloom tone={tone} />
                  </svg>
                  <b data-long={name.length > 8 || undefined}>
                    {name.split("_").map((part, j) => (
                      <Fragment key={part}>
                        {j > 0 && (
                          <>
                            _<wbr />
                          </>
                        )}
                        {part}
                      </Fragment>
                    ))}
                  </b>
                  <span>
                    {type === "Env"
                      ? "Environment variable"
                      : "Command line tool"}
                  </span>
                  <em>{STATUS[type][plots[i] ?? "seed"]}</em>
                </div>

                {i === THIRSTY &&
                  phase === "watering" &&
                  DROPS.map((style) => (
                    <i key={style.left} className="drop" style={style} />
                  ))}
              </div>

              <svg className="roots" viewBox="0 0 90 52" aria-hidden="true">
                <path d="M46 0V50M46 14Q80 18 86 40M46 8Q12 14 2 32" />
              </svg>
            </li>
          ))}
        </ul>
      </div>

      <div className="soil">
        <div className="soil-inner">
          <div className="terminal">
            <p>
              <span className="prompt">$</span> eden check
            </p>

            <ul>
              {CHECKS.map(({ name, type, message }, i) => {
                const isMissing = i === THIRSTY && !isDone;

                return (
                  <li
                    key={name}
                    data-hidden={plots[i] === "seed" || undefined}
                    data-missing={isMissing || undefined}
                  >
                    <span>{isMissing ? "🥀" : "🌱"}</span>
                    <span>
                      <span className="dim">{type}:</span> <b>{name}</b> -{" "}
                      <span className="message">
                        {isMissing ? "not set" : message}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ul>

            <p role="status" data-hidden={!isSettled || undefined}>
              {isSettled
                ? summarize(
                    isDone ? CHECKS.length : CHECKS.length - 1,
                    isDone ? 0 : 1,
                  )
                : " "}
            </p>
          </div>

          <div className="watering">
            <Button
              variant="unstyled"
              className="water"
              disabled={phase !== "dry"}
              onClick={water}
            >
              {WATER_LABEL[phase]}
            </Button>
            <p data-hidden={isDone || undefined}>
              Fix what's missing, and Eden checks again
            </p>
            <Button
              ref={replay}
              variant="unstyled"
              className="replay"
              onClick={plant}
            >
              Run the check again
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default GardenBed;
