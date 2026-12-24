"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { useInView } from "motion/react";
import { Pause, Play } from "lucide-react";
import type { MediaItem } from "@/lib/projects";
import { useLocale } from "@/components/locale-provider";
import { cn, screenSizes } from "@/lib/utils";

/**
 * A project's real screens, sliding by on their own. The amber bar of the current screen is the
 * clock: when it fills up, the next screen comes. So pausing it, scrolling away and reduced motion
 * (no bar animation at all) stop the slides with no timer to keep in step.
 */
export function Showreel({
  items,
  address,
  eager,
  sizes,
  delay = 0,
  className,
}: {
  items: MediaItem[];
  /** Shown in the frame's bar when people can open the product at an address. */
  address?: string;
  eager?: boolean;
  /** The widths the screens are shown at. */
  sizes: string;
  /** Seconds the first screen waits longer, so reels side by side don't all move at once. */
  delay?: number;
  className?: string;
}) {
  const { locale, t } = useLocale();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const [paused, setPaused] = useState(false);
  // One extra slide, a copy of the first, makes last → first slide forward; `at` then snaps back.
  const [{ at, snap }, setAt] = useState({ at: 0, snap: false });
  // Screens are mounted one ahead of the current one: a card nobody watches loads two, not six.
  const [ahead, setAhead] = useState(1);
  const count = items.length;
  const go = (to: number) => {
    setAt({ at: to, snap: false });
    setAhead((a) => Math.max(a, to + 1));
  };
  const current = at % count;
  const caption = (m: MediaItem) => (locale === "fa" ? m.captionFa : m.caption) ?? "";

  return (
    <div ref={ref} className={cn("@container flex min-w-0 flex-col", className)}>
      <div className="border-border bg-bg-2 flex h-10 items-center gap-1.5 border-b px-4" dir="ltr">
        <span aria-hidden className="bg-border-strong size-2 rounded-full" />
        <span aria-hidden className="bg-border-strong size-2 rounded-full" />
        <span aria-hidden className="bg-border-strong size-2 rounded-full" />
        {address && <span className="text-muted ms-2 font-mono text-[11px]">{address}</span>}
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
              {(i <= ahead || i === count) && (
                <Image
                  src={m.src}
                  alt={i === at ? caption(m) : ""}
                  fill
                  loading={eager && i === 0 ? "eager" : undefined}
                  sizes={screenSizes(sizes)}
                  quality={90}
                  className="object-cover object-top"
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Above the link that covers a whole card, so its buttons can be pressed there. */}
      <div className="border-border pointer-events-auto relative z-20 flex min-h-[57px] items-center gap-3 border-t px-4 py-2.5 @max-xl:flex-wrap @max-xl:gap-y-0">
        {/* Two lines are always kept free, so a longer caption never moves the page. In a narrow
            reel they get a row of their own. */}
        <p className="text-muted line-clamp-2 min-w-0 flex-1 text-xs leading-[18px]! @max-xl:min-h-9 @max-xl:basis-full">
          {caption(items[current]!)}
        </p>
        <div className="flex shrink-0 items-center @max-xl:-ms-1 @max-xl:w-full">
          {items.map((m, i) => (
            <button
              key={m.src}
              type="button"
              aria-label={caption(m)}
              aria-current={i === current || undefined}
              onClick={() => go(i)}
              className="group/bar rounded-full px-1 py-3"
            >
              <span className="bg-border-strong group-hover/bar:bg-muted relative block h-[3px] w-6 overflow-hidden rounded-full transition-colors">
                {i === current && (
                  <span
                    key={at}
                    onAnimationEnd={() => go(at + 1)}
                    style={{
                      animationPlayState: inView && !paused ? "running" : "paused",
                      animationDelay: at === 0 ? `${delay}s` : undefined,
                    }}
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
