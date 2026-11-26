"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Counts from zero to `value` once the number scrolls into view. The final
 * figure is what the server renders, so search engines, screen readers and
 * reduced motion readers all get the real number with no animation.
 */
export function CountUp({ value }: { value: number }) {
  const [shown, setShown] = useState(value);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let wait = 0;
    // While the envelope intro is still playing on top, start once it has gone.
    const introPlaying = !document.documentElement.dataset.introSeen && document.querySelector(".intro");
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const run = () => {
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / 1200);
          setShown(Math.round(value * (1 - Math.pow(1 - t, 3))));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        // The count only leaves the real number once a frame actually runs, so
        // anything that never animates (a crawler, a link preview) keeps it.
        frame = requestAnimationFrame(tick);
      };
      if (introPlaying) wait = window.setTimeout(run, 3500);
      else run();
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      window.clearTimeout(wait);
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <span ref={ref} className="tabular-nums">
      {shown.toLocaleString("en-US")}
    </span>
  );
}
