"use client";

import { useEffect, useRef, useState } from "react";

function markAt(marks: readonly number[], time: number) {
  let current = 0;
  for (const mark of marks) if (mark <= time) current = mark;
  return current;
}

/**
 * A looping scene clock that advances only at the given marks (seconds within the
 * cycle), so a scene re-renders a handful of times per loop instead of every frame.
 * Elapsed time is kept across pauses so the loop resumes where it stopped.
 */
export function useCycleTime(
  playing: boolean,
  marks: readonly number[],
  cycle: number,
) {
  const [time, setTime] = useState(0);
  const elapsed = useRef(0);
  useEffect(() => {
    if (!playing) return;
    const start = performance.now() - elapsed.current * 1000;
    let timer = 0;
    const tick = () => {
      const now = ((performance.now() - start) / 1000) % cycle;
      setTime(markAt(marks, now));
      const next = marks.find((mark) => mark > now) ?? cycle;
      timer = window.setTimeout(tick, (next - now) * 1000 + 8);
    };
    timer = window.setTimeout(tick, 0);
    return () => {
      window.clearTimeout(timer);
      elapsed.current = ((performance.now() - start) / 1000) % cycle;
    };
  }, [playing, marks, cycle]);
  return time;
}
