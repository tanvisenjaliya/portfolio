"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { STATS } from "@/data/site";
import { Reveal } from "../Reveal";

function AnimatedNumber({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (prefersReduced || !inView || hasAnimated.current) return;
    hasAnimated.current = true;

    const duration = 900;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplay(target);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, prefersReduced, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefersReduced ? target : display}
      {suffix}
    </span>
  );
}

export function ImpactSection() {
  return (
    <section
      id="impact"
      aria-labelledby="impact-heading"
      className="border-b border-[var(--border)] bg-[var(--surface-2)] py-10 sm:py-14"
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8 lg:px-12">
        <h2 id="impact-heading" className="sr-only">
          Key impact numbers
        </h2>

        <Reveal>
          <div className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-6 shadow-xs"
              >
                <p className="font-heading text-3xl font-bold tracking-tight text-[var(--primary-bright)] sm:text-4xl">
                  <AnimatedNumber target={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-2.5 text-sm leading-snug text-[var(--text-muted)] sm:text-base">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
