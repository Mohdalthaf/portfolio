"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeftRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  Compass,
  Gauge,
  KeyRound,
  LayoutTemplate,
  PanelBottom,
  ShoppingCart,
  Sparkles,
  Tags,
  ToggleRight,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import SpotlightCard from "@/components/SpotlightCard";
import type { Responsibility } from "@/lib/case-studies";
  
const ease = [0.22, 1, 0.36, 1] as const;

const ICONS: Record<Responsibility["icon"], LucideIcon> = {
  layout: LayoutTemplate,
  pricing: Tags,
  sync: ArrowLeftRight,
  compass: Compass,
  wrench: Wrench,
  gauge: Gauge,
  toggle: ToggleRight,
  code: Code2,
  sparkles: Sparkles,
  zap: Zap,
  key: KeyRound,
  toolbox: Gauge,
  footer: PanelBottom,
  cart: ShoppingCart,
};

/** Horizontal, snap-scrolling row of cards with arrow controls and a counter. */
export function ResponsibilityGrid({ items }: { items: Responsibility[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState({ index: 0, canPrev: false, canNext: true });

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const step = card ? card.offsetWidth + 16 : 1;
    const canNext = el.scrollLeft + el.clientWidth < el.scrollWidth - 4;
    setState({
      // At the very end, show the last card number.
      index: canNext
        ? Math.min(items.length - 1, Math.round(el.scrollLeft / step))
        : items.length - 1,
      canPrev: el.scrollLeft > 4,
      canNext,
    });
  }, [items.length]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const scrollByCards = (dir: 1 | -1) => {
    const el = trackRef.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    const perView = Math.max(1, Math.floor(el.clientWidth / (card.offsetWidth + 16)));
    el.scrollBy({ left: dir * perView * (card.offsetWidth + 16), behavior: "smooth" });
  };

  return (
    <div>
      <div className="mb-5 flex items-center justify-between gap-4">
        <p className="text-sm tabular-nums text-white/45">
          <span className="font-semibold text-white">
            {String(state.index + 1).padStart(2, "0")}
          </span>{" "}
          / {String(items.length).padStart(2, "0")}
          <span className="ml-3 hidden text-white/35 sm:inline">
            Scroll or use the arrows
          </span>
        </p>
        <div className="flex gap-2">
          {([-1, 1] as const).map((dir) => {
            const enabled = dir === -1 ? state.canPrev : state.canNext;
            const Arrow = dir === -1 ? ChevronLeft : ChevronRight;
            return (
              <button
                key={dir}
                type="button"
                onClick={() => scrollByCards(dir)}
                disabled={!enabled}
                aria-label={dir === -1 ? "Previous cards" : "Next cards"}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-accent hover:bg-accent disabled:cursor-default disabled:opacity-30 disabled:hover:border-white/15 disabled:hover:bg-transparent"
              >
                <Arrow className="h-4 w-4" />
              </button>
            );
          })}
        </div>
      </div>

      <div
        ref={trackRef}
        role="list"
        aria-label="What I worked on"
        className="-mx-1 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-1 pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, #000 0.25rem, #000 calc(100% - 3rem), transparent)",
        }}
      >
        {items.map((item, i) => {
          const Icon = ICONS[item.icon];
          return (
            <motion.div
              key={item.title}
              role="listitem"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: Math.min(i, 3) * 0.06, ease }}
              className="w-[78%] shrink-0 snap-start sm:w-72"
            >
              <SpotlightCard
                spotlightColor="rgba(255, 45, 85, 0.55)"
                borderGlow={0.8}
                intensity={0.12}
                className="flex h-full flex-col rounded-2xl! p-6!"
                style={
                  {
                    "--spotlight-card-surface": "rgba(255,255,255,0.025)",
                    "--spotlight-card-shadow": "none",
                  } as React.CSSProperties
                }
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-xs font-semibold tabular-nums text-white/25">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-5 text-base font-semibold tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">
                  {item.text}
                </p>
                {item.tags && (
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/4 px-2.5 py-1 text-[11px] text-white/60"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
