"use client";

import { useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { motion } from "framer-motion";
import {
  BadgeCheck,
  CalendarClock,
  ExternalLink,
  Link2,
  Maximize2,
  Monitor,
  Smartphone,
  X,
} from "lucide-react";
import CountUp from "@/components/CountUp";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import type {
  MetricRating,
  PageSpeedRun,
  PerformanceReport as Report,
  VitalsMetric,
} from "@/lib/case-studies";
import { cn } from "@/lib/utils";
import { SegmentSwitch } from "./pill-tabs";

const ease = [0.22, 1, 0.36, 1] as const;

/** PageSpeed Insights' own colour bands. */
const RATING = {
  good: { color: "#0cce6b", label: "Good" },
  average: { color: "#ffa400", label: "Needs improvement" },
  poor: { color: "#ff4e42", label: "Poor" },
} satisfies Record<MetricRating, { color: string; label: string }>;

function scoreColor(score: number) {
  if (score >= 90) return RATING.good.color;
  if (score >= 50) return RATING.average.color;
  return RATING.poor.color;
}

function ScoreRing({ score, label }: { score: number; label: string }) {
  const r = 42;
  const c = 2 * Math.PI * r;
  const color = scoreColor(score);

  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <div className="relative h-24 w-24 md:h-28 md:w-28">
        <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
          <circle cx="50" cy="50" r={r} fill={`${color}14`} stroke={`${color}2e`} strokeWidth="7" />
          <motion.circle
            cx="50"
            cy="50"
            r={r}
            fill="none"
            stroke={color}
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={c}
            initial={{ strokeDashoffset: c }}
            whileInView={{ strokeDashoffset: c * (1 - score / 100) }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease }}
            style={{ filter: `drop-shadow(0 0 6px ${color}66)` }}
          />
        </svg>
        <span
          className="absolute inset-0 flex items-center justify-center text-2xl font-extrabold tabular-nums tracking-tight md:text-3xl"
          style={{ color }}
        >
          <CountUp to={score} duration={1.4} />
        </span>
      </div>
      <p className="text-xs font-medium text-white/70">{label}</p>
    </div>
  );
}

function RatingBar({ rating }: { rating: MetricRating }) {
  return (
    <div className="mt-3 flex gap-1" aria-hidden>
      {(Object.keys(RATING) as MetricRating[]).map((key) => (
        <span
          key={key}
          className="h-1.5 flex-1 rounded-full transition-opacity"
          style={{
            background: RATING[key].color,
            opacity: key === rating ? 1 : 0.15,
          }}
        />
      ))}
    </div>
  );
}

function Metric({
  name,
  short,
  metric,
  large = false,
}: {
  name: string;
  short: string;
  metric: VitalsMetric;
  large?: boolean;
}) {
  const { color, label } = RATING[metric.rating];
  return (
    <div className="rounded-2xl border border-white/8 bg-black/30 p-4 md:p-5">
      <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-white/45">
        <span
          className="h-2 w-2 shrink-0 rounded-full"
          style={{ background: color, boxShadow: `0 0 10px ${color}` }}
        />
        {short}
      </p>
      <p
        className={cn(
          "mt-2 whitespace-nowrap font-extrabold tabular-nums tracking-tight",
          large ? "text-2xl xl:text-3xl" : "text-xl xl:text-2xl"
        )}
        style={{ color }}
      >
        {metric.value}
      </p>
      <p className="mt-1 text-xs text-white/45">{name}</p>
      <RatingBar rating={metric.rating} />
      <p className="sr-only">Rated {label}</p>
    </div>
  );
}

function ReportLightbox({
  shots,
  title,
  reportDate,
  url,
}: {
  shots: PageSpeedRun["screenshots"];
  title: string;
  reportDate: string;
  url: string;
}) {
  const [open, setOpen] = useState(false);
  const cover = shots[0];
  if (!cover) return null;

  return (
    <DialogPrimitive.Root open={open} onOpenChange={setOpen}>
      <DialogPrimitive.Trigger asChild>
        <button
          type="button"
          className="group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-white/10 bg-white text-left"
          aria-label={`Open the original ${title} screenshot`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={cover.src}
            alt={`${title}, ${cover.label} — unedited screenshot`}
            loading="lazy"
            className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <span className="absolute inset-x-0 bottom-0 flex h-20 items-end justify-center bg-linear-to-t from-black/85 to-transparent pb-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/60 px-4 py-2 text-xs font-medium text-white backdrop-blur-md">
              <Maximize2 className="h-3.5 w-3.5" />
              View original report
              {shots.length > 1 && (
                <span className="text-white/50">· {shots.length} screens</span>
              )}
            </span>
          </span>
        </button>
      </DialogPrimitive.Trigger>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-[80] bg-black/85 backdrop-blur-sm" />
        <DialogPrimitive.Content className="fixed inset-3 z-[81] flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0b0b0d] outline-none md:inset-x-[max(1.5rem,calc(50%-30rem))] md:inset-y-6">
          <div className="flex shrink-0 items-center justify-between gap-4 border-b border-white/10 px-5 py-4">
            <div className="min-w-0">
              <DialogPrimitive.Title className="truncate text-sm font-semibold text-white">
                {title}
              </DialogPrimitive.Title>
              <DialogPrimitive.Description className="mt-0.5 truncate text-xs text-white/50">
                Report from {reportDate} · {url}
              </DialogPrimitive.Description>
            </div>
            <DialogPrimitive.Close
              aria-label="Close"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 text-white/70 transition-colors hover:border-accent hover:text-accent"
            >
              <X className="h-4 w-4" />
            </DialogPrimitive.Close>
          </div>
          <div
            data-lenis-prevent
            className="flex-1 space-y-6 overflow-y-auto overscroll-contain p-4 md:p-6"
          >
            {shots.map((shot, i) => (
              <figure key={shot.src} className="mx-auto max-w-5xl">
                <figcaption className="mb-2 flex items-center gap-2 text-xs text-white/50">
                  <span className="tabular-nums text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {shot.label}
                </figcaption>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={shot.src}
                  alt={`${title}, ${shot.label} — full unedited screenshot`}
                  className="w-full rounded-xl bg-white"
                />
              </figure>
            ))}
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

function RunPanel({
  run,
  device,
  report,
}: {
  run: PageSpeedRun;
  device: "Mobile" | "Desktop";
  report: Report;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease }}
      className="grid gap-4"
    >
      {/* Lighthouse category scores */}
      <div className="grid grid-cols-2 gap-6 rounded-3xl border border-white/10 bg-linear-to-b from-white/5 to-transparent px-4 py-8 sm:grid-cols-4">
        <ScoreRing score={run.scores.performance} label="Performance" />
        <ScoreRing score={run.scores.accessibility} label="Accessibility" />
        <ScoreRing score={run.scores.bestPractices} label="Best Practices" />
        <ScoreRing score={run.scores.seo} label="SEO" />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.35fr_1fr]">
        {/* Field data — real users */}
        <div className="rounded-3xl border border-white/10 bg-white/2 p-5 md:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-white">
                Core Web Vitals Assessment
              </p>
              <p className="mt-1 text-xs text-white/45">
                Real Chrome users · latest 28-day period
              </p>
            </div>
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold",
                run.field.passed
                  ? "bg-[#0cce6b]/15 text-[#0cce6b]"
                  : "bg-[#ff4e42]/15 text-[#ff4e42]"
              )}
            >
              <BadgeCheck className="h-3.5 w-3.5" />
              {run.field.passed ? "Passed" : "Failed"}
            </span>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <Metric large short="LCP" name="Largest Contentful Paint" metric={run.field.lcp} />
            <Metric large short="INP" name="Interaction to Next Paint" metric={run.field.inp} />
            <Metric large short="CLS" name="Cumulative Layout Shift" metric={run.field.cls} />
          </div>
          <p className="mt-5 text-[11px] uppercase tracking-[0.18em] text-white/35">
            Other notable metrics
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <Metric short="FCP" name="First Contentful Paint" metric={run.field.fcp} />
            <Metric short="TTFB" name="Time to First Byte" metric={run.field.ttfb} />
          </div>
        </div>

        {/* Proof */}
        <div className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/2 p-5 md:p-6">
          <div>
            <p className="text-sm font-semibold text-white">The original report</p>
            <p className="mt-1 text-xs leading-relaxed text-white/45">
              Unedited PageSpeed Insights screenshots ({device.toLowerCase()}),
              with the report date and tested URL visible.
            </p>
          </div>
          <ReportLightbox
            shots={run.screenshots}
            title={`PageSpeed Insights — ${device}`}
            reportDate={report.reportDate}
            url={report.url}
          />
          <a
            href={report.reportLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-auto inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-xs font-semibold text-white/80 transition-colors hover:border-accent/60 hover:text-white"
          >
            Run the test yourself on PageSpeed
            <ExternalLink className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>

      {/* Lab data — only when it comes from the same run */}
      {run.lab && (
        <div className="rounded-3xl border border-white/10 bg-white/2 p-5 md:p-6">
          <p className="text-sm font-semibold text-white">Lighthouse lab metrics</p>
          <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-5">
            <Metric short="FCP" name="First Contentful Paint" metric={run.lab.fcp} />
            <Metric short="LCP" name="Largest Contentful Paint" metric={run.lab.lcp} />
            <Metric short="TBT" name="Total Blocking Time" metric={run.lab.tbt} />
            <Metric short="CLS" name="Cumulative Layout Shift" metric={run.lab.cls} />
            <Metric short="SI" name="Speed Index" metric={run.lab.si} />
          </div>
        </div>
      )}
    </motion.div>
  );
}

export function PerformanceReport({ report }: { report: Report }) {
  const [device, setDevice] = useState("mobile");
  return (
    <Tabs value={device} onValueChange={setDevice} className="gap-5">
      <div className="flex flex-col gap-5 rounded-3xl border border-accent/25 bg-accent/5 p-5 md:flex-row md:items-center md:justify-between md:p-6">
        <div className="min-w-0 space-y-2">
          <p className="inline-flex items-center gap-2 rounded-full bg-[#0cce6b]/12 px-3 py-1 text-xs font-semibold text-[#0cce6b]">
            <BadgeCheck className="h-3.5 w-3.5" />
            Verified with Google PageSpeed Insights
          </p>
          <p className="flex items-center gap-2 text-sm text-white/75">
            <CalendarClock className="h-4 w-4 shrink-0 text-white/40" />
            Report from {report.reportDate}
          </p>
          <a
            href={report.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-w-0 items-center gap-2 text-sm text-white/75 underline-offset-4 hover:text-white hover:underline"
          >
            <Link2 className="h-4 w-4 shrink-0 text-white/40" />
            <span className="truncate">{report.url}</span>
          </a>
        </div>
        <SegmentSwitch
          label="Report device"
          className="shrink-0 self-start md:self-center"
          value={device}
          onChange={setDevice}
          options={[
            { value: "mobile", label: "Mobile", icon: <Smartphone className="h-3.5 w-3.5" /> },
            { value: "desktop", label: "Desktop", icon: <Monitor className="h-3.5 w-3.5" /> },
          ]}
        />
      </div>

      <TabsContent value="mobile">
        <RunPanel run={report.mobile} device="Mobile" report={report} />
      </TabsContent>
      <TabsContent value="desktop">
        <RunPanel run={report.desktop} device="Desktop" report={report} />
      </TabsContent>

      {report.work.length > 0 && (
        <ul className="grid gap-3 sm:grid-cols-3">
          {report.work.map((item) => (
            <li
              key={item}
              className="flex gap-3 rounded-2xl border border-white/8 bg-white/2 p-4 text-sm leading-relaxed text-white/65"
            >
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0cce6b] shadow-[0_0_10px_#0cce6b]" />
              {item}
            </li>
          ))}
        </ul>
      )}
    </Tabs>
  );
}
