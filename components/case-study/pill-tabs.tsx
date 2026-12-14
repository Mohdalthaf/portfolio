"use client";

import type { ComponentProps } from "react";
import { TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

/** shadcn Tabs restyled as dark pills to match the portfolio. */
export function PillTabsList({
  className,
  ...props
}: ComponentProps<typeof TabsList>) {
  return (
    <TabsList
      className={cn(
        "h-auto max-w-full flex-wrap justify-start gap-1 rounded-3xl border border-white/10 bg-white/4 p-1 group-data-[orientation=horizontal]/tabs:h-auto",
        className
      )}
      {...props}
    />
  );
}

export function PillTabsTrigger({
  className,
  ...props
}: ComponentProps<typeof TabsTrigger>) {
  return (
    <TabsTrigger
      className={cn(
        "h-auto cursor-pointer rounded-full border-0 px-4 py-1.5 text-xs font-medium text-white/55 after:hidden hover:text-white",
        // Replace the outside focus outline/ring (it doubled up with the active pill) with a subtle inset ring.
        "outline-none! focus-visible:outline-none! focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-white/40",
        "data-[state=active]:bg-accent data-[state=active]:text-white data-[state=active]:shadow-[0_8px_24px_-10px_rgba(255,45,85,0.9)]",
        "dark:text-white/55 dark:hover:text-white dark:data-[state=active]:border-transparent dark:data-[state=active]:bg-accent dark:data-[state=active]:text-white",
        className
      )}
      {...props}
    />
  );
}
