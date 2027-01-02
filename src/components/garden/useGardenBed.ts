import { useCallback, useEffect, useRef, useState } from "react";

import { CHECKS, THIRSTY } from "./checks";

export type PlotState = "seed" | "up" | "dry";
export type Phase = "checking" | "dry" | "watering" | "done";

const SEEDS: PlotState[] = CHECKS.map(() => "seed");

/** The bed once the check has finished, before or after watering. */
const settled = (isWatered: boolean): PlotState[] =>
  CHECKS.map((_, i) => (i === THIRSTY && !isWatered ? "dry" : "up"));

/**
 * Runs the garden bed: seeds come up one by one as each check passes, the last
 * one wilts, and watering it runs the check again.
 */
const useGardenBed = () => {
  const [plots, setPlots] = useState<PlotState[]>(SEEDS);
  const [phase, setPhase] = useState<Phase>("checking");
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clear = useCallback(() => {
    for (const timer of timers.current) clearTimeout(timer);
    timers.current = [];
  }, []);

  const at = useCallback((ms: number, run: () => void) => {
    timers.current.push(setTimeout(run, ms));
  }, []);

  const plant = useCallback(() => {
    clear();

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPlots(settled(false));
      setPhase("dry");
      return;
    }

    setPlots(SEEDS);
    setPhase("checking");

    CHECKS.forEach((_, i) => {
      at(400 + i * 330, () =>
        setPlots((prev) => prev.map((plot, j) => (i === j ? "up" : plot))),
      );
    });

    // Long enough after the last one is up to be seen standing first
    at(400 + THIRSTY * 330 + 650, () => {
      setPlots(settled(false));
      setPhase("dry");
    });
  }, [at, clear]);

  const water = useCallback(() => {
    clear();

    const finish = () => {
      setPlots(settled(true));
      setPhase("done");
    };

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }

    setPhase("watering");
    at(800, finish);
  }, [at, clear]);

  useEffect(() => {
    plant();

    return clear;
  }, [plant, clear]);

  return { plots, phase, plant, water };
};

export default useGardenBed;
