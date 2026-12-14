"use client";

import { useEffect, useMemo, useState } from "react";
import BranchedMenu, { type BranchedMenuItem } from "@/components/BranchedMenu";

export type NavSection = { id: string; label: string; group: string };

/** Scrolls to a case-study section, via Lenis on the full page or natively inside the Sneak Peek overlay. */
function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const insideOverlay = el.closest("[data-lenis-prevent]");
  if (!insideOverlay && window.__lenis) {
    window.__lenis.scrollTo(el, { offset: -96 });
  } else {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

/**
 * "On this page" menu for a case study: sections are grouped into branches,
 * the branch line draws to whichever section is currently being read, and
 * clicking a section scrolls to it.
 */
export function SectionNav({ sections }: { sections: NavSection[] }) {
  const [active, setActive] = useState(sections[0]?.id ?? "");

  const items = useMemo<BranchedMenuItem[]>(() => {
    const groups: BranchedMenuItem[] = [];
    sections.forEach((section, i) => {
      let group = groups.find((g) => g.label === section.group);
      if (!group) {
        group = { label: section.group, children: [] };
        groups.push(group);
      }
      group.children!.push({
        value: section.id,
        label: section.label,
        icon: (
          <span className="w-4 text-[10px] font-semibold tabular-nums tracking-wider opacity-70">
            {String(i + 1).padStart(2, "0")}
          </span>
        ),
      });
    });
    return groups;
  }, [sections]);

  // The active section is the last one whose top has passed ~35% of the viewport.
  useEffect(() => {
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!els.length) return;

    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        const current = sections.find((s) => visible.has(s.id));
        if (current) setActive(current.id);
      },
      // A thin band across the upper part of the viewport.
      { rootMargin: "-35% 0px -64% 0px" }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  return (
    <div>
      <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.28em] text-white/35">
        On this page
      </p>
      <BranchedMenu
        items={items}
        defaultOpen={items.map((_, i) => i)}
        active={active}
        onSelect={(value) => {
          setActive(value);
          scrollToSection(value);
        }}
        color="#f5f5f5"
        accentColor="#ff2d55"
        lineColor="rgba(255,255,255,0.14)"
        width={208}
        rowHeight={32}
        indent={36}
        fontSize={13}
      />
    </div>
  );
}
