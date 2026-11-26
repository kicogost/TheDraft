"use client";

import { useEffect, useState } from "react";

type EnvelopeIntroProps = {
  kicker: string;
  title: string;
  sub: string;
  skip: string;
};

const KEY = "draft-intro-seen";
const LENGTH_MS = 4000;

/**
 * The homepage opening: the logo's envelope opens, a letter rises out of it
 * with the welcome line, then the whole thing lifts away to show the page.
 *
 * Shown once per browser session. The inline script runs while the HTML is
 * still being parsed, before the overlay is painted, so a repeat visit or a
 * reader who prefers reduced motion never sees a flash of it. Click, tap or
 * Escape skips it. The overlay is decoration only, so it is hidden from
 * screen readers and the page underneath is fully rendered the whole time.
 */
export function EnvelopeIntro({ kicker, title, sub, skip }: EnvelopeIntroProps) {
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (document.documentElement.dataset.introSeen) {
      setGone(true);
      return;
    }
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      // Private mode can refuse storage. The intro then just plays again next time.
    }
    const done = window.setTimeout(() => setGone(true), LENGTH_MS);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setGone(true);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(done);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  if (gone) return null;

  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: `try{if(sessionStorage.getItem("${KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.introSeen="1"}catch(e){}`,
        }}
      />
      <div className="intro" aria-hidden="true" onClick={() => setGone(true)}>
        <div className="intro-envelope">
          <div className="intro-back" />
          <div className="intro-letter">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ash sm:text-xs">
              {kicker}
            </span>
            <span className="mt-2 block font-display text-[clamp(22px,6vw,40px)] uppercase leading-none text-ink">
              {title}
            </span>
            <span className="mt-2 block font-mono text-[10px] text-ink-soft sm:text-xs">{sub}</span>
          </div>
          <svg className="intro-front" viewBox="0 0 470 331" preserveAspectRatio="none">
            <path d="M0 0 L235 187 L470 0 L470 331 L0 331 Z" />
          </svg>
          <svg className="intro-flap" viewBox="0 0 470 187" preserveAspectRatio="none">
            <path d="M0 0 L470 0 L235 187 Z" />
          </svg>
        </div>
        <span className="intro-skip font-mono text-xs uppercase tracking-[0.2em]">{skip} &rarr;</span>
      </div>
    </>
  );
}
