"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { Dict } from "@/lib/dictionary";

/** The jobs on one line that draws itself as you scroll; the ones still going keep a pulse. */
export function Timeline({ items }: { items: Dict["about"]["experience"] }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const drawn = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <ol ref={ref} className="relative mt-5 space-y-8">
      <span aria-hidden className="bg-border absolute inset-y-2 inset-s-[5px] w-px" />
      <motion.span
        aria-hidden
        className="bg-accent absolute inset-y-2 inset-s-[4.5px] w-0.5 origin-top rounded-full"
        style={{ scaleY: reduce ? 1 : drawn }}
      />
      {items.map((e) => (
        <li key={e.org} className="relative ps-7">
          <motion.span
            aria-hidden
            className="bg-bg border-accent absolute inset-s-0 top-1.5 grid size-[11px] place-items-center rounded-full border-2"
            initial={{ scale: 0.4, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, margin: "0px 0px -25% 0px" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {e.now && (
              <span className="bg-accent absolute size-[11px] rounded-full motion-safe:animate-ping motion-safe:[animation-duration:2.4s]" />
            )}
            {e.now && <span className="bg-accent relative size-[7px] rounded-full" />}
          </motion.span>
          <div className="flex flex-wrap items-baseline justify-between gap-x-3">
            <h3 className="text-sm font-medium">
              <bdi>{e.role}</bdi> <span className="text-accent-text">· {e.org}</span>
            </h3>
            <span className="text-muted shrink-0 font-mono text-[11px]">{e.period}</span>
          </div>
          <p className="text-muted mt-0.5 text-xs">
            {e.place}
            {e.href && (
              <>
                {" · "}
                <a
                  href={e.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent-text inline-flex items-center gap-0.5 underline-offset-4 hover:underline"
                >
                  <bdi>{e.href.replace("https://", "")}</bdi>
                  <ArrowUpRight className="size-3 rtl:-scale-x-100" />
                </a>
              </>
            )}
          </p>
          <p className="text-muted mt-1.5 text-[13px] leading-relaxed">{e.note}</p>
        </li>
      ))}
    </ol>
  );
}
