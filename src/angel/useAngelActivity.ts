import { useCallback, useEffect, useRef, useState } from "react";
import type { AngelStatus } from "./Angel";

const perches = ["center", "right", "left"] as const;
const demo =
  import.meta.env.DEV &&
  new URLSearchParams(window.location.search).get("angel") === "demo";
const flightInterval = demo ? 4_000 : 2 * 60_000;
const sleepDelay = demo ? 10_000 : 5 * 60_000;

export function useAngelActivity(status: AngelStatus) {
  const [perch, setPerch] = useState(0);
  const [pose, setPose] = useState<"idle" | "flying" | "sleeping">("idle");
  const sleepTimer = useRef<number | undefined>(undefined);
  const sleeping = pose === "sleeping";

  const wake = useCallback(() => {
    window.clearTimeout(sleepTimer.current);
    setPose((current) => current === "sleeping" ? "idle" : current);
    if (status === "idle") {
      sleepTimer.current = window.setTimeout(() => setPose("sleeping"), sleepDelay);
    }
  }, [status]);

  useEffect(() => {
    wake();
    return () => window.clearTimeout(sleepTimer.current);
  }, [wake]);

  useEffect(() => {
    if (status !== "idle" || sleeping) return;

    const timer = window.setInterval(() => {
      setPerch((current) => (current + 1) % perches.length);
      setPose("flying");
    }, flightInterval);
    return () => window.clearInterval(timer);
  }, [status, sleeping]);

  useEffect(() => {
    if (pose !== "flying") return;
    const timer = window.setTimeout(() => setPose("idle"), 1600);
    return () => window.clearTimeout(timer);
  }, [pose]);

  return {
    pose: status === "idle" ? pose : status,
    perch: perches[perch],
    wake,
  };
}
