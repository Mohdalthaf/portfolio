"use client";

import dynamic from "next/dynamic";
import {
  useEffect,
  useState,
  useSyncExternalStore,
  type RefObject,
} from "react";

// three.js is only downloaded when the badge renders, and never on the server.
const Lanyard = dynamic(() => import("@/components/Lanyard"), { ssr: false });

const BADGE = {
  frontImage: "/assets/lanyard/badge-front.webp",
  backImage: "/assets/lanyard/badge-back.webp",
  cornerRadius: 0.5,
  strapLength: 0.65,
  strapWidth: 0.9,
  strapColor: "#000000",
} as const;

/** Badge height on desktop, in px. */
const DESKTOP_CARD_HEIGHT = 440;

const WIDE = "(min-width: 1024px)";
const subscribe = (onChange: () => void) => {
  const query = window.matchMedia(WIDE);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};
/** True on desktop widths. Only one badge (one WebGL canvas) is ever mounted. */
function useWide() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(WIDE).matches,
    () => false
  );
}

/**
 * Desktop: the badge canvas covers the contact section from the "Let's work
 * together" heading down, so the strap starts level with the heading and the
 * card can be dragged anywhere below it. The canvas sits beneath the form (the
 * card slides under it); clicks pass through except on the card itself.
 * It hangs above the centre of `column`.
 */
export function ContactBadgeOverlay({
  sectionRef,
  columnRef,
}: {
  sectionRef: RefObject<HTMLElement | null>;
  columnRef: RefObject<HTMLElement | null>;
}) {
  const wide = useWide();
  const [frame, setFrame] = useState<{
    anchor: number;
    size: number;
    top: number;
  } | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const column = columnRef.current;
    if (!wide || !section || !column) return;
    const measure = () => {
      const s = section.getBoundingClientRect();
      const c = column.getBoundingClientRect();
      const heading = section.querySelector("h2")?.getBoundingClientRect();
      if (!s.width || !s.height) return;
      // Canvas starts at the heading's top edge; the strap enters from there.
      const top = Math.round(heading ? heading.top - s.top : 0);
      const height = s.height - top;
      const anchor = Math.round(((c.left + c.width / 2 - s.left) / s.width) * 1000) / 1000;
      const size = Math.round(Math.min(0.6, DESKTOP_CARD_HEIGHT / height) * 1000) / 1000;
      setFrame((prev) =>
        prev && prev.anchor === anchor && prev.size === size && prev.top === top
          ? prev
          : { anchor, size, top }
      );
    };
    const observer = new ResizeObserver(measure);
    observer.observe(section);
    observer.observe(column);
    return () => observer.disconnect();
  }, [wide, sectionRef, columnRef]);

  if (!wide || !frame) return null;
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 bottom-0 z-0"
      style={{ top: frame.top }}
    >
      <Lanyard
        {...BADGE}
        passThrough
        anchor={frame.anchor}
        size={frame.size}
        className="pointer-events-none"
      />
    </div>
  );
}

/** Phones and tablets: the badge sits in its own block above the form. */
export function ContactBadgeInline() {
  const wide = useWide();
  if (wide) return null;
  return (
    <Lanyard
      {...BADGE}
      anchor="center"
      size={0.66}
      className="absolute! inset-0"
    />
  );
}
