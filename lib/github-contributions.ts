/**
 * Public GitHub contribution calendars, read from the same HTML fragment
 * github.com renders on a profile — no API token needed. Server-only: call it
 * from a server component; Next caches every request for a day.
 *
 * Note: GitHub's default "last year" fragment can under-count, so the rolling
 * last-12-months view is rebuilt from the per-year calendars (which match the
 * total shown on the profile).
 */

export type ContributionDay = {
  /** YYYY-MM-DD */
  date: string;
  count: number;
  /** GitHub's intensity bucket, 0 (none) – 4 (most). */
  level: 0 | 1 | 2 | 3 | 4;
};

export type ContributionPeriod = {
  /** "last-year" or the calendar year, e.g. "2025". */
  id: string;
  label: string;
  total: number;
  days: ContributionDay[];
  /** True when the period ends today (so a "current streak" makes sense). */
  live: boolean;
};

export type ContributionCalendar = {
  username: string;
  /** Last 12 months first, then calendar years, newest first. */
  periods: ContributionPeriod[];
  /** ISO time the data was fetched. */
  fetchedAt: string;
};

const REVALIDATE_SECONDS = 60 * 60 * 24;
/** Used if the account's creation year can't be looked up. */
const FALLBACK_YEARS = 5;

const fetchText = async (url: string) => {
  const res = await fetch(url, {
    headers: { "User-Agent": "portfolio-contribution-graph" },
    next: { revalidate: REVALIDATE_SECONDS },
  });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.text();
};

async function getFirstYear(username: string, currentYear: number) {
  try {
    const res = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
      headers: { "User-Agent": "portfolio-contribution-graph", Accept: "application/vnd.github+json" },
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (res.ok) {
      const { created_at } = (await res.json()) as { created_at?: string };
      const year = created_at ? new Date(created_at).getUTCFullYear() : NaN;
      if (Number.isFinite(year) && year <= currentYear) return year;
    }
  } catch {
    // fall through
  }
  return currentYear - FALLBACK_YEARS + 1;
}

async function getYear(username: string, year: number) {
  const html = await fetchText(
    `https://github.com/users/${encodeURIComponent(username)}/contributions?from=${year}-01-01&to=${year}-12-31`
  );
  return parseContributionHtml(html);
}

export async function getContributionCalendar(
  username: string
): Promise<ContributionCalendar | null> {
  try {
    const today = new Date().toISOString().slice(0, 10);
    const currentYear = Number(today.slice(0, 4));
    const firstYear = await getFirstYear(username, currentYear);
    const years = Array.from({ length: currentYear - firstYear + 1 }, (_, i) => currentYear - i);

    const results = await Promise.all(
      years.map((year) => getYear(username, year).catch(() => null))
    );

    const periods: ContributionPeriod[] = [];
    years.forEach((year, i) => {
      const parsed = results[i];
      if (!parsed) return;
      // A calendar year ends today at the latest.
      const days = parsed.days.filter((d) => d.date <= today);
      const total = parsed.total ?? days.reduce((sum, d) => sum + d.count, 0);
      periods.push({ id: String(year), label: String(year), total, days, live: year === currentYear });
    });
    // Drop trailing (oldest) years with no contributions at all.
    while (periods.length > 1 && periods[periods.length - 1].total === 0) periods.pop();
    if (!periods.length) return null;

    // Rolling 12 months, starting on the Sunday on/before one year ago (like GitHub's grid).
    const start = new Date(`${today}T00:00:00Z`);
    start.setUTCFullYear(start.getUTCFullYear() - 1);
    start.setUTCDate(start.getUTCDate() + 1);
    start.setUTCDate(start.getUTCDate() - start.getUTCDay());
    const from = start.toISOString().slice(0, 10);
    const lastYearDays = periods
      .filter((p) => Number(p.id) >= currentYear - 1)
      .flatMap((p) => p.days)
      .filter((d) => d.date >= from && d.date <= today)
      .sort((a, b) => a.date.localeCompare(b.date));
    periods.unshift({
      id: "last-year",
      label: "Last 12 months",
      total: lastYearDays.reduce((sum, d) => sum + d.count, 0),
      days: lastYearDays,
      live: true,
    });

    return { username, periods, fetchedAt: new Date().toISOString() };
  } catch {
    return null;
  }
}

export function parseContributionHtml(
  html: string
): { total: number | null; days: ContributionDay[] } | null {
  // Tooltips carry the exact count: "<tool-tip for="contribution-day-component-0-1" …>3 contributions on May 4th.</tool-tip>"
  const counts = new Map<string, number>();
  for (const m of html.matchAll(/<tool-tip[^>]*\bfor="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
    const n = m[2].trim().match(/^(\d[\d,]*)\s+contributions?\b/);
    counts.set(m[1], n ? Number(n[1].replace(/,/g, "")) : 0);
  }

  const days: ContributionDay[] = [];
  for (const m of html.matchAll(/<td\b[^>]*\bdata-date="(\d{4}-\d{2}-\d{2})"[^>]*>/g)) {
    const tag = m[0];
    const id = tag.match(/\bid="([^"]+)"/)?.[1];
    const level = Number(tag.match(/\bdata-level="(\d)"/)?.[1] ?? 0);
    days.push({
      date: m[1],
      count: (id && counts.get(id)) || 0,
      level: Math.min(4, Math.max(0, level)) as ContributionDay["level"],
    });
  }
  if (!days.length) return null;
  days.sort((a, b) => a.date.localeCompare(b.date));

  const heading = html.match(/([\d,]+)\s+contributions?\s+in\s+(?:the last year|\d{4})/);
  return { total: heading ? Number(heading[1].replace(/,/g, "")) : null, days };
}
