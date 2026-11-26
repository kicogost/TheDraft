"use client";

import { useEffect, useState } from "react";

type MoneyIntroProps = {
  kicker: string;
  title: string;
  skip: string;
};

const LENGTH_MS = 2950;

// Where each bill lands, relative to the envelope's mouth: x and y offset, end rotation,
// start delay. Fixed rather than random so the server and the browser render the same thing.
const BILLS = [
  { x: "-40vw", y: "-14vh", r: "-38deg", d: "0.95s" },
  { x: "38vw", y: "-16vh", r: "32deg", d: "0.98s" },
  { x: "-16vw", y: "-20vh", r: "-14deg", d: "1.01s" },
  { x: "18vw", y: "-19vh", r: "18deg", d: "1.01s" },
  { x: "-44vw", y: "22vh", r: "-62deg", d: "1.07s" },
  { x: "42vw", y: "26vh", r: "58deg", d: "1.07s" },
  { x: "-2vw", y: "-21vh", r: "6deg", d: "1.10s" },
  { x: "-30vw", y: "48vh", r: "-24deg", d: "1.13s" },
  { x: "30vw", y: "52vh", r: "26deg", d: "1.16s" },
  { x: "-24vw", y: "8vh", r: "40deg", d: "1.19s" },
  { x: "26vw", y: "6vh", r: "-44deg", d: "1.22s" },
  { x: "-10vw", y: "58vh", r: "-70deg", d: "1.25s" },
  { x: "12vw", y: "62vh", r: "72deg", d: "1.28s" },
  { x: "46vw", y: "-4vh", r: "12deg", d: "1.31s" },
  { x: "-46vw", y: "60vh", r: "-12deg", d: "1.34s" },
  { x: "44vw", y: "64vh", r: "20deg", d: "1.37s" },
];

/**
 * The media kit opening: the logo's envelope drops in, the flap opens and a
 * burst of dollar bills flies out of it before the overlay lifts away. About
 * three seconds, on every visit to /advertise (unlike the homepage intro, which
 * plays once per session).
 *
 * Readers who prefer reduced motion never see it: the inline script hides it
 * before paint. Click, tap or Escape skips it. Decoration only, so it is
 * hidden from screen readers and the page underneath is rendered the whole time.
 */
export function MoneyIntro({ kicker, title, skip }: MoneyIntroProps) {
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (document.documentElement.dataset.moneySkip) {
      setGone(true);
      return;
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
          __html: `try{if(matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.moneySkip="1"}catch(e){}`,
        }}
      />
      <div className="money-intro" aria-hidden="true" onClick={() => setGone(true)}>
        <div className="intro-envelope">
          <div className="intro-back" />
          <div className="intro-letter">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ash sm:text-xs">
              {kicker}
            </span>
            <span className="mt-2 block font-display text-[clamp(22px,6vw,40px)] uppercase leading-none text-ink">
              {title}
            </span>
          </div>
          {BILLS.map((bill, index) => (
            <span
              key={index}
              className="money-bill"
              style={
                {
                  "--x": bill.x,
                  "--y": bill.y,
                  "--r": bill.r,
                  animationDelay: bill.d,
                } as React.CSSProperties
              }
            >
              $
            </span>
          ))}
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
