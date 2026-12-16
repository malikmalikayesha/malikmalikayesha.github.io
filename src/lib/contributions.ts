// GitHub contribution graph data.
//
// At build time we read the public contribution calendar from github.com.
// The deploy workflow rebuilds the site every day, so the graph stays current.
// If GitHub can't be reached, the snapshot in src/data/contributions-snapshot.json is used.
// In the browser, a small script also tries a public JSON mirror and redraws the
// graph if it has newer data (see ContributionGraph.astro).

import snapshot from '../data/contributions-snapshot.json';

export type Day = { date: string; level: number };
export type Contributions = { total: number; days: Day[]; source: 'github' | 'snapshot' };

let cached: Promise<Contributions> | undefined;

export function getContributions(user: string): Promise<Contributions> {
  cached ??= load(user);
  return cached;
}

async function load(user: string): Promise<Contributions> {
  if (process.env.SKIP_GITHUB_FETCH !== '1') {
    try {
      const res = await fetch(`https://github.com/users/${user}/contributions`, {
        headers: { 'User-Agent': 'portfolio-build' },
        signal: AbortSignal.timeout(10_000),
      });
      if (res.ok) {
        const parsed = parse(await res.text());
        if (parsed) return { ...parsed, source: 'github' };
      }
      console.warn(`[contributions] github.com answered ${res.status}; using the snapshot`);
    } catch (err) {
      console.warn(`[contributions] could not reach github.com (${(err as Error).message}); using the snapshot`);
    }
  }
  return { total: snapshot.total, days: snapshot.days, source: 'snapshot' };
}

function parse(html: string): { total: number; days: Day[] } | null {
  const days: Day[] = [];
  for (const m of html.matchAll(/<td\b[^>]*\bdata-date="(\d{4}-\d{2}-\d{2})"[^>]*>/g)) {
    const level = /\bdata-level="([0-4])"/.exec(m[0]);
    if (level) days.push({ date: m[1], level: Number(level[1]) });
  }
  days.sort((a, b) => a.date.localeCompare(b.date));
  const total = /([\d,]+)\s+contributions?\s+in the last year/i.exec(html);
  if (days.length < 300 || !total) return null;
  return { total: Number(total[1].replace(/,/g, '')), days };
}

// Lay the days out in week columns (Sunday on top), like GitHub does.
export function toWeeks(days: Day[]) {
  if (!days.length) return { cells: [] as (Day | null)[], weeks: 0, months: [] as { col: number; name: string }[] };
  const first = new Date(days[0].date + 'T00:00:00Z');
  const lead = first.getUTCDay();
  const cells: (Day | null)[] = [...Array(lead).fill(null), ...days];
  while (cells.length % 7) cells.push(null);
  const weeks = cells.length / 7;
  const names = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const months: { col: number; name: string }[] = [];
  let last = -1;
  for (let w = 0; w < weeks; w++) {
    const day = cells.slice(w * 7, w * 7 + 7).find(Boolean);
    if (!day) continue;
    const month = Number(day.date.slice(5, 7)) - 1;
    if (month !== last) {
      if (!months.length || w - months[months.length - 1].col >= 3) months.push({ col: w, name: names[month] });
      last = month;
    }
  }
  return { cells, weeks, months };
}

// Simple facts from the calendar: days with any contribution, the longest run
// of such days, and the weekday with the most activity (by GitHub's 0-4 levels).
export function insights(days: Day[]) {
  let active = 0, streak = 0, longest = 0;
  const byWeekday = [0, 0, 0, 0, 0, 0, 0];
  for (const d of days) {
    if (d.level > 0) { active++; streak++; longest = Math.max(longest, streak); } else streak = 0;
    byWeekday[new Date(d.date + 'T00:00:00Z').getUTCDay()] += d.level;
  }
  const names = ['Sundays', 'Mondays', 'Tuesdays', 'Wednesdays', 'Thursdays', 'Fridays', 'Saturdays'];
  const top = byWeekday.indexOf(Math.max(...byWeekday));
  return { active, longest, busiestWeekday: names[top], days: days.length };
}
