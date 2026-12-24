"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { useInView } from "motion/react";
import { Pause, Play } from "lucide-react";
import type { MediaItem } from "@/lib/projects";
import { useLocale } from "@/components/locale-provider";
import { cn } from "@/lib/utils";

/**
 * A project's real screens, sliding by on their own. The amber bar of the current screen is the
 * clock: when it fills up, the next screen comes. So pausing it, scrolling away and reduced motion
 * (no bar animation at all) stop the slides with no timer to keep in step.
 */
export function Showreel({
  items,
  address,
  eager,
}: {
  items: MediaItem[];
  address: string;
  eager?: boolean;
}) {
  const { locale, t } = useLocale();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const [paused, setPaused] = useState(false);
  // One extra slide, a copy of the first, makes last → first slide forward; `at` then snaps back.
  const [{ at, snap }, setAt] = useState({ at: 0, snap: false });
  const count = items.length;
  const current = at % count;
  const caption = (m: MediaItem) => (locale === "fa" ? m.captionFa : m.caption) ?? "";

  return (
    <div ref={ref} className="flex min-w-0 flex-col">
      <div
        className="border-border bg-bg-2 flex items-center gap-1.5 border-b px-4 py-2.5"
        dir="ltr"
      >
        <span aria-hidden className="bg-border-strong size-2 rounded-full" />
        <span aria-hidden className="bg-border-strong size-2 rounded-full" />
        <span aria-hidden className="bg-border-strong size-2 rounded-full" />
        <span className="text-muted ms-2 font-mono text-[11px]">{address}</span>
      </div>

      {/* ltr in both languages: the maths of the track, not the reading order. */}
      <div className="relative aspect-[16/10] overflow-hidden" dir="ltr">
        <div
          className={cn(
            "flex h-full",
            !snap && "transition-transform duration-700 ease-[cubic-bezier(0.77,0,0.175,1)]",
          )}
          style={{ transform: `translateX(-${at * 100}%)` }}
          onTransitionEnd={() => at === count && setAt({ at: 0, snap: true })}
        >
          {[...items, items[0]!].map((m, i) => (
            <div key={i} aria-hidden={i !== at} className="relative h-full w-full shrink-0">
              <Image
                src={m.src}
                alt={i === at ? caption(m) : ""}
                fill
                loading={eager && i === 0 ? "eager" : undefined}
                sizes="(min-width: 1180px) 660px, (min-width: 1024px) 58vw, 100vw"
                className="object-cover object-top"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="border-border flex items-center gap-3 border-t px-4 py-2.5 max-sm:flex-wrap max-sm:gap-y-0">
        {/* Two lines kept free on phones, so a longer caption never moves the page. */}
        <p className="text-muted min-w-0 flex-1 truncate text-xs max-sm:line-clamp-2 max-sm:min-h-8 max-sm:basis-full max-sm:whitespace-normal">
          {caption(items[current]!)}
        </p>
        <div className="flex shrink-0 items-center max-sm:-ms-1 max-sm:w-full">
          {items.map((m, i) => (
            <button
              key={m.src}
              type="button"
              aria-label={caption(m)}
              aria-current={i === current || undefined}
              onClick={() => setAt({ at: i, snap: false })}
              className="group/bar rounded-full px-1 py-3"
            >
              <span className="bg-border-strong group-hover/bar:bg-muted relative block h-[3px] w-6 overflow-hidden rounded-full transition-colors">
                {i === current && (
                  <span
                    key={at}
                    onAnimationEnd={() => setAt({ at: at + 1, snap: false })}
                    style={{ animationPlayState: inView && !paused ? "running" : "paused" }}
                    className="bg-accent absolute inset-0 origin-left rounded-full motion-safe:animate-[reel_3.6s_linear_forwards] rtl:origin-right"
                  />
                )}
              </span>
            </button>
          ))}
          <button
            type="button"
            aria-label={paused ? t.projects.play : t.projects.pause}
            onClick={() => setPaused(!paused)}
            className="text-muted hover:text-text ms-auto grid size-8 place-items-center rounded-full transition-colors motion-reduce:hidden"
          >
            {paused ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
          </button>
        </div>
      </div>
    </div>
  );
}
