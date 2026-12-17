"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { Tabs as TabsPrimitive } from "radix-ui";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import type { ShowcaseItem } from "@/lib/case-studies";
import { cn } from "@/lib/utils";
import { SegmentSwitch } from "./pill-tabs";

const ease = [0.22, 1, 0.36, 1] as const;

function Shot({ src, alt, phone }: { src: string; alt: string; phone?: boolean }) {
  if (phone) {
    return (
      <div className="flex aspect-16/10 w-full items-center justify-center bg-linear-to-b from-white/4 to-transparent p-4">
        <a
          href={src}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open full-size: ${alt}`}
          className="h-full overflow-hidden rounded-[1.4rem] border-[5px] border-[#1b1b1f] bg-black ring-1 ring-white/15"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            className="aspect-9/19 h-full w-auto object-cover object-top"
          />
        </a>
      </div>
    );
  }
  return (
    <a
      href={src}
      target="_blank"
      rel="noopener noreferrer"
      className="group block overflow-hidden"
      aria-label={`Open full-size: ${alt}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="aspect-16/10 w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
      />
    </a>
  );
}

/** Screenshot(s) inside a minimal browser frame, with an optional phone overlay. */
function BrowserFrame({ item, domain }: { item: ShowcaseItem; domain: string }) {
  const multi = item.shots.length > 1;
  const [shot, setShot] = useState(item.shots[0].label);

  const frame = (
    <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#111114] shadow-[0_40px_100px_-40px_rgba(0,0,0,0.9)]">
      <div className="flex items-center gap-3 border-b border-white/8 px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </span>
        <span className="min-w-0 flex-1 truncate rounded-md bg-white/6 px-3 py-1 text-center font-mono text-[11px] text-white/45">
          {domain}{item.path}
        </span>
      </div>
      {multi ? (
        item.shots.map((shot) => (
          <TabsContent key={shot.label} value={shot.label} className="mt-0">
            <Shot src={shot.src} alt={shot.alt} phone={shot.phone} />
          </TabsContent>
        ))
      ) : (
        <Shot src={item.shots[0].src} alt={item.shots[0].alt} />
      )}
    </div>
  );

  return (
    <div className="relative">
      <div
        aria-hidden
        className="absolute -inset-4 rounded-[2rem] bg-accent/10 blur-3xl"
      />
      <div className="relative">
        {multi ? (
          <Tabs value={shot} onValueChange={setShot} className="gap-3">
            <SegmentSwitch
              label={`${item.title} screens`}
              size="sm"
              options={item.shots.map((s) => ({ value: s.label, label: s.label }))}
              value={shot}
              onChange={setShot}
            />
            {frame}
          </Tabs>
        ) : (
          frame
        )}

        {item.mobile && (
          <div className="absolute -bottom-6 -right-2 w-[24%] min-w-24 overflow-hidden rounded-[1.4rem] border-[5px] border-[#1b1b1f] bg-black shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)] ring-1 ring-white/15 md:-right-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.mobile.src}
              alt={item.mobile.alt}
              loading="lazy"
              decoding="async"
              className="aspect-9/19 w-full object-cover object-top"
            />
          </div>
        )}
      </div>
    </div>
  );
}

function FeaturePanel({ item, index, domain }: { item: ShowcaseItem; index: number; domain: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease }}
    >
      <div className="grid gap-6 md:grid-cols-[1.15fr_1fr] md:items-end md:gap-10">
        <div>
          <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.24em] text-accent">
            <span className="tabular-nums text-white/35">
              {String(index + 1).padStart(2, "0")}
            </span>
            {item.eyebrow}
          </p>
          <h3 className="mt-4 text-[clamp(1.5rem,2.6vw,2.1rem)] font-bold leading-tight tracking-[-0.03em] text-white">
            {item.title}
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-white/60 md:text-[15px]">
            {item.text}
          </p>
        </div>
        <ul className="space-y-3">
          {item.points.map((point) => (
            <li key={point} className="flex gap-3 text-sm text-white/75">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                <Check className="h-3 w-3" />
              </span>
              {point}
            </li>
          ))}
        </ul>
      </div>
      <div className={cn("mt-8", item.mobile && "mr-4 md:mr-8")}>
        <BrowserFrame item={item} domain={domain} />
      </div>
    </motion.div>
  );
}

/** One feature at a time: a row of feature tabs, the selected feature below. */
export function FeatureShowcase({ items, domain }: { items: ShowcaseItem[]; domain: string }) {
  const [active, setActive] = useState(items[0]?.title ?? "");
  const index = Math.max(0, items.findIndex((item) => item.title === active));
  const next = items[(index + 1) % items.length];
  const listRef = useRef<HTMLDivElement>(null);

  const select = (title: string) => {
    setActive(title);
    // Keep the chosen tab visible in the horizontally scrolling list on phones.
    listRef.current
      ?.querySelector<HTMLElement>(`[data-feature="${CSS.escape(title)}"]`)
      ?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });
  };

  return (
    <TabsPrimitive.Root value={active} onValueChange={select}>
      <TabsPrimitive.List
        ref={listRef}
        aria-label="Features"
        className="-mx-1 flex snap-x gap-2 overflow-x-auto px-1 pb-2 [-ms-overflow-style:none] [scrollbar-width:none] md:grid md:grid-cols-4 md:overflow-visible md:pb-0 [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item, i) => (
          <TabsPrimitive.Trigger
            key={item.title}
            value={item.title}
            data-feature={item.title}
            className={cn(
              "group relative w-44 shrink-0 cursor-pointer snap-start rounded-2xl border border-white/10 bg-white/2 p-4 text-left transition-colors duration-300 md:w-auto",
              // One border only: no outside outline; keyboard focus just brightens the border.
              "outline-none! focus-visible:outline-none! hover:border-white/25 focus-visible:border-white/50",
              "data-[state=active]:border-accent/60 data-[state=active]:bg-accent/8"
            )}
          >
            <span className="flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.2em] text-white/40 group-data-[state=active]:text-accent">
              {item.eyebrow}
              <span className="tabular-nums">{String(i + 1).padStart(2, "0")}</span>
            </span>
            <span className="mt-2 block text-sm font-semibold leading-snug text-white/70 group-data-[state=active]:text-white">
              {item.title}
            </span>
          </TabsPrimitive.Trigger>
        ))}
      </TabsPrimitive.List>

      {items.map((item, i) => (
        <TabsPrimitive.Content
          key={item.title}
          value={item.title}
          className="mt-10 outline-none md:mt-12"
        >
          <FeaturePanel item={item} index={i} domain={domain} />
        </TabsPrimitive.Content>
      ))}

      {items.length > 1 && (
        <div className="mt-12 flex items-center justify-between gap-4 border-t border-white/8 pt-6">
          <p className="text-sm tabular-nums text-white/45">
            <span className="font-semibold text-white">
              {String(index + 1).padStart(2, "0")}
            </span>{" "}
            / {String(items.length).padStart(2, "0")}
          </p>
          <button
            type="button"
            onClick={() => select(next.title)}
            className="group inline-flex cursor-pointer items-center gap-3 rounded-full border border-white/15 py-2 pl-5 pr-2 text-sm text-white/80 transition-colors hover:border-accent hover:text-white"
          >
            <span className="truncate">
              <span className="text-white/40">Next:</span> {next.title}
            </span>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/8 transition-colors group-hover:bg-accent">
              <ArrowRight className="h-4 w-4" />
            </span>
          </button>
        </div>
      )}
    </TabsPrimitive.Root>
  );
}
