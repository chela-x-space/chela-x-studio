"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { EnterpriseSpeed } from "@/types/studio";

export const ENTERPRISE_SPEEDS = [1, 2, 5, 10] as const satisfies readonly EnterpriseSpeed[];

export interface EnterpriseClockController {
  enterpriseTimeMs: number | null;
  isRunning: boolean;
  speed: EnterpriseSpeed;
  pause: () => void;
  resume: () => void;
  setSpeed: (speed: EnterpriseSpeed) => void;
}

export function useEnterpriseClock(): EnterpriseClockController {
  const [enterpriseTimeMs, setEnterpriseTimeMs] = useState<number | null>(null);
  const [isRunning, setIsRunning] = useState(true);
  const [speed, setSpeedState] = useState<EnterpriseSpeed>(1);
  const initializedRef = useRef(false);
  const simulatedAnchorRef = useRef(0);
  const realAnchorRef = useRef(0);
  const isRunningRef = useRef(true);
  const speedRef = useRef<EnterpriseSpeed>(1);

  const readEnterpriseTime = useCallback((realNow: number) => {
    if (!isRunningRef.current) {
      return simulatedAnchorRef.current;
    }

    return (
      simulatedAnchorRef.current +
      (realNow - realAnchorRef.current) * speedRef.current
    );
  }, []);

  const synchronizeAnchor = useCallback(
    (realNow: number) => {
      const enterpriseNow = readEnterpriseTime(realNow);
      simulatedAnchorRef.current = enterpriseNow;
      realAnchorRef.current = realNow;
      setEnterpriseTimeMs(enterpriseNow);
    },
    [readEnterpriseTime],
  );

  useEffect(() => {
    const realNow = performance.now();
    simulatedAnchorRef.current = Date.now();
    realAnchorRef.current = realNow;
    initializedRef.current = true;
    setEnterpriseTimeMs(simulatedAnchorRef.current);

    const timer = window.setInterval(() => {
      setEnterpriseTimeMs(readEnterpriseTime(performance.now()));
    }, 250);

    return () => {
      initializedRef.current = false;
      window.clearInterval(timer);
    };
  }, [readEnterpriseTime]);

  const pause = useCallback(() => {
    if (!initializedRef.current || !isRunningRef.current) {
      return;
    }

    synchronizeAnchor(performance.now());
    isRunningRef.current = false;
    setIsRunning(false);
  }, [synchronizeAnchor]);

  const resume = useCallback(() => {
    if (!initializedRef.current || isRunningRef.current) {
      return;
    }

    realAnchorRef.current = performance.now();
    isRunningRef.current = true;
    setIsRunning(true);
  }, []);

  const setSpeed = useCallback(
    (nextSpeed: EnterpriseSpeed) => {
      if (!initializedRef.current || speedRef.current === nextSpeed) {
        return;
      }

      synchronizeAnchor(performance.now());
      speedRef.current = nextSpeed;
      setSpeedState(nextSpeed);
    },
    [synchronizeAnchor],
  );

  return {
    enterpriseTimeMs,
    isRunning,
    speed,
    pause,
    resume,
    setSpeed,
  };
}
