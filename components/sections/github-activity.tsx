"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CalendarDays, Flame, GitCommitHorizontal, Trophy } from "lucide-react";
import type {
  ContributionCalendar,
  ContributionDay,
} from "@/lib/github-contributions";
import CountUp from "@/components/CountUp";
import { SegmentSwitch } from "@/components/case-study/pill-tabs";
import { SectionHeading } from "./section-heading";
import { cn } from "@/lib/utils";

const LEVEL_CLASS: Record<ContributionDay["level"], string> = {
  0: "bg-white/[0.05]",
  1: "bg-accent/25",
  2: "bg-accent/45",
  3: "bg-accent/70",
  4: "bg-accent shadow-[0_0_10px_rgba(255,45,85,0.55)]",
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WEEKDAYS = ["", "Mon", "", "Wed", "", "Fri", ""];

const parseDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
};
const formatDate = (iso: string) =>
  parseDate(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

/** Days grouped into Sunday-first week columns, padded so every column has 7 slots. */
function toWeeks(days: ContributionDay[]) {
  const weeks: (ContributionDay | null)[][] = [];
  let week: (ContributionDay | null)[] = [];
  days.forEach((day, i) => {
    const weekday = parseDate(day.date).getUTCDay();
    if (i === 0) week = Array.from({ length: weekday }, () => null);
    week.push(day);
    if (weekday === 6) {
      weeks.push(week);
      week = [];
    }
  });
  if (week.length) weeks.push([...week, ...Array.from({ length: 7 - week.length }, () => null)]);
  return weeks;
}

function getStats(days: ContributionDay[], live: boolean) {
  let longest = 0;
  let run = 0;
  let best: ContributionDay | null = null;
  for (const day of days) {
    run = day.count > 0 ? run + 1 : 0;
    longest = Math.max(longest, run);
    if (day.count > 0 && (!best || day.count > best.count)) best = day;
  }
  // Current streak: count back from today (or yesterday, if nothing yet today).
  let current = 0;
  let i = live ? days.length - 1 : -1;
  if (i >= 0 && days[i].count === 0) i--;
  for (; i >= 0 && days[i].count > 0; i--) current++;
  return {
    activeDays: days.filter((d) => d.count > 0).length,
    longest,
    current,
    best,
  };
}

export function GitHubActivity({
  calendar,
  profileUrl,
}: {
  calendar: ContributionCalendar | null;
  profileUrl: string;
}) {
  const [periodId, setPeriodId] = useState(calendar?.periods[0]?.id ?? "");
  const period = calendar?.periods.find((p) => p.id === periodId) ?? calendar?.periods[0];
  const weeks = useMemo(() => (period ? toWeeks(period.days) : []), [period]);
  const stats = useMemo(() => (period ? getStats(period.days, period.live) : null), [period]);
  const isRolling = period?.id === "last-year";
  const range = isRolling ? "in the last year" : `in ${period?.label}`;
  const [hovered, setHovered] = useState<{ day: ContributionDay; x: number; y: number } | null>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);

  // On narrow screens the graph scrolls sideways: start at the newest weeks.
  useEffect(() => {
    const el = scrollerRef.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, [weeks]);

  // Month label above the first week column that starts in that month.
  const monthLabels = useMemo(
    () =>
      weeks.map((week, i) => {
        const first = week.find(Boolean);
        if (!first) return "";
        const month = parseDate(first.date).getUTCMonth();
        const prev = weeks[i - 1]?.find(Boolean);
        return !prev || parseDate(prev.date).getUTCMonth() !== month ? MONTHS[month] : "";
      }),
    [weeks]
  );

  const statCards = stats && period
    ? [
        { icon: GitCommitHorizontal, label: "Contributions", value: period.total, suffix: "", note: range },
        { icon: CalendarDays, label: "Active days", value: stats.activeDays, suffix: "", note: "days with a contribution" },
        {
          icon: Flame,
          label: "Longest streak",
          value: stats.longest,
          suffix: stats.longest === 1 ? " day" : " days",
          note: !period.live
            ? range
            : stats.current
              ? `Current: ${stats.current} ${stats.current === 1 ? "day" : "days"}`
              : "Back at it soon",
        },
        { icon: Trophy, label: "Best day", value: stats.best?.count ?? 0, suffix: "", note: stats.best ? formatDate(stats.best.date) : "—" },
      ]
    : [];

  return (
    <section className="border-t border-white/5 py-28 lg:py-36">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="GitHub"
            title="Shipping in"
            titleMuted="public."
            description="Every square is a day of commits, pull requests and reviews on GitHub. Pick a year to look back."
          />
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-white/15 px-5 py-2.5 text-xs font-semibold tracking-wide text-white/80 transition-colors hover:border-accent/60 hover:text-white md:self-end"
          >
            @{calendar?.username ?? "GitHub"}
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>

        {calendar && period && stats ? (
          <>
            {calendar.periods.length > 1 && (
              <SegmentSwitch
                label="Contribution period"
                size="sm"
                className="mt-12"
                value={period.id}
                onChange={(id) => {
                  setHovered(null);
                  setPeriodId(id);
                }}
                options={calendar.periods.map((p) => ({ value: p.id, label: p.label }))}
              />
            )}

            <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {statCards.map((card, i) => (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl"
                >
                  <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-white/45">
                    <card.icon className="h-3.5 w-3.5 text-accent" />
                    {card.label}
                  </div>
                  <p className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">
                    <CountUp key={`${period.id}-${card.label}`} to={card.value} duration={1.2} />
                    {card.suffix && <span className="text-lg text-white/50">{card.suffix}</span>}
                  </p>
                  <p className="mt-1 text-xs text-white/40">{card.note}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative mt-6 rounded-2xl border border-white/10 bg-linear-to-b from-white/[0.05] to-white/[0.015] p-5 backdrop-blur-xl md:p-7"
            >
              {/* Scrolls sideways on small screens; newest weeks are on the right. */}
              <div
                ref={scrollerRef}
                className="overflow-x-auto pb-2 [scrollbar-width:thin]"
                onMouseLeave={() => setHovered(null)}
                onScroll={() => setHovered(null)}
              >
                <div className="inline-grid min-w-max grid-cols-[auto_1fr] gap-x-3">
                  <div />
                  <div className="mb-2 flex gap-[3px] text-[10px] text-white/40">
                    {monthLabels.map((label, i) => (
                      <span key={i} className="w-3 overflow-visible whitespace-nowrap md:w-[13px] lg:w-[15px]">
                        {label}
                      </span>
                    ))}
                  </div>

                  <div className="grid grid-rows-7 gap-[3px] text-[10px] leading-3 text-white/35 md:leading-[13px] lg:leading-[15px]">
                    {WEEKDAYS.map((d, i) => (
                      <span key={i}>{d}</span>
                    ))}
                  </div>
                  <div className="flex gap-[3px]">
                    {weeks.map((week, w) => (
                      <div key={w} className="grid grid-rows-7 gap-[3px]">
                        {week.map((day, d) =>
                          day ? (
                            <span
                              key={day.date}
                              role="img"
                              aria-label={`${day.count} contribution${day.count === 1 ? "" : "s"} on ${formatDate(day.date)}`}
                              onMouseEnter={(e) => {
                                const r = e.currentTarget.getBoundingClientRect();
                                setHovered({ day, x: r.left + r.width / 2, y: r.top });
                              }}
                              className={cn(
                                "h-3 w-3 rounded-[3px] transition-transform duration-150 hover:scale-125 md:h-[13px] md:w-[13px] lg:h-[15px] lg:w-[15px]",
                                LEVEL_CLASS[day.level]
                              )}
                            />
                          ) : (
                            <span key={`pad-${d}`} className="h-3 w-3 md:h-[13px] md:w-[13px] lg:h-[15px] lg:w-[15px]" />
                          )
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-3 text-[11px] text-white/40 sm:flex-row sm:items-center sm:justify-between">
                <p>
                  {period.total} contribution{period.total === 1 ? "" : "s"}{" "}
                  {isRolling && period.days.length
                    ? `from ${formatDate(period.days[0].date)} to ${formatDate(period.days[period.days.length - 1].date)}`
                    : range}
                </p>
                <div className="flex items-center gap-1.5">
                  <span>Less</span>
                  {([0, 1, 2, 3, 4] as const).map((level) => (
                    <span key={level} className={cn("h-3 w-3 rounded-[3px]", LEVEL_CLASS[level])} />
                  ))}
                  <span>More</span>
                </div>
              </div>
            </motion.div>

            {hovered && (
              <div
                role="tooltip"
                className="pointer-events-none fixed z-50 -translate-x-1/2 -translate-y-[calc(100%+8px)] whitespace-nowrap rounded-lg border border-white/10 bg-[#111114] px-3 py-1.5 text-xs text-white shadow-xl"
                style={{ left: hovered.x, top: hovered.y }}
              >
                <span className="font-semibold text-accent">
                  {hovered.day.count === 0 ? "No" : hovered.day.count}
                </span>{" "}
                contribution{hovered.day.count === 1 ? "" : "s"} · {formatDate(hovered.day.date)}
              </div>
            )}
          </>
        ) : (
          <p className="mt-14 rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-sm text-white/55">
            The contribution graph couldn&apos;t be loaded right now.{" "}
            <a href={profileUrl} target="_blank" rel="noopener noreferrer" className="text-accent underline-offset-4 hover:underline">
              See it on GitHub
            </a>
            .
          </p>
        )}
      </div>
    </section>
  );
}
