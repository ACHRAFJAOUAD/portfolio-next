"use client";
import { useEffect, useState, useSyncExternalStore } from "react";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(callback: () => void) {
  const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getSnapshot() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getServerSnapshot() {
  return false;
}

export default function TypeWriter({ text, speed = 40 }: { text: string; speed?: number }) {
  const reducedMotion = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [progress, setProgress] = useState({ text: "", count: 0 });

  useEffect(() => {
    if (reducedMotion) return;
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setProgress({ text, count: i });
      if (i >= text.length) clearInterval(interval);
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed, reducedMotion]);

  const count = progress.text === text ? progress.count : 0;
  const displayed = reducedMotion ? text : text.slice(0, count);
  const done = reducedMotion || count >= text.length;

  return (
    <span>
      {displayed}
      {!done && <span className="animate-pulse motion-reduce:animate-none text-green-400">▋</span>}
    </span>
  );
}
