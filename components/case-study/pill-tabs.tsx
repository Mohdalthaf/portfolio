"use client";

import type { ReactNode } from "react";
import RubberSegment from "@/components/RubberSegment";
import { cn } from "@/lib/utils";

export type SegmentOption = { value: string; label: ReactNode; icon?: ReactNode };

/**
 * React Bits Rubber Segment in the site's dark + red style. It only picks the
 * value; pair it with a controlled <Tabs value={…}> so the TabsContent panels follow.
 */
export function SegmentSwitch({
  options,
  value,
  onChange,
  label,
  size = "md",
  className,
}: {
  options: SegmentOption[];
  value: string;
  onChange: (value: string) => void;
  label: string;
  size?: "sm" | "md";
  className?: string;
}) {
  return (
    // Scrolls sideways on very narrow screens instead of overflowing.
    <div
      className={cn(
        "max-w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        className
      )}
    >
      <RubberSegment
        items={options}
        value={value}
        onChange={(next) => onChange(next)}
        aria-label={label}
        size={size}
        radius={999}
        inset={4}
        equalSlots={false}
        trackColor="rgba(255,255,255,0.05)"
        thumbColor="#ff2d55"
        textColor="#ffffff"
        activeTextColor="#ffffff"
        // An inset ring instead of a border, so the thumb measurements stay exact.
        // Height/padding override the component's presets (its CSS vars are inline, hence !).
        className={cn(
          // Same gap on the buttons' grid and the thumb overlay's grid (its direct child div).
          "min-w-max gap-1 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)] [&>div]:gap-1",
          size === "sm"
            ? "[--rs-h:36px]! [--rs-pad:12px]! sm:[--rs-h:38px]! sm:[--rs-pad:18px]!"
            : "[--rs-h:42px]! [--rs-pad:20px]!"
        )}
      />
    </div>
  );
}
