import { NavIcons } from "@/components/icons";
import { GITHUB_URL, GITHUB_USERNAME } from "@/lib/data";

type Day = { date: string; count: number; level: number };

async function load(): Promise<{ days: Day[]; total: number } | null> {
  if (!GITHUB_USERNAME) return null;
  try {
    const res = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`,
      { next: { revalidate: 60 * 60 * 12 } },
    );
    if (!res.ok) return null;
    const json = (await res.json()) as { contributions: Day[]; total: { lastYear?: number } };
    return { days: json.contributions, total: json.total.lastYear ?? 0 };
  } catch {
    return null;
  }
}

function toWeeks(days: Day[]) {
  const weeks: Day[][] = [];
  for (let i = 0; i < days.length; i += 7) weeks.push(days.slice(i, i + 7));
  return weeks.slice(-52);
}

// Empty grid used until a GitHub username is set or when the API is unreachable.
function emptyWeeks(): Day[][] {
  return Array.from({ length: 52 }, (_, w) =>
    Array.from({ length: 7 }, (_, d) => ({ date: `${w}-${d}`, count: 0, level: 0 })),
  );
}

export async function Contributions() {
  const data = await load();
  const weeks = data ? toWeeks(data.days) : emptyWeeks();

  return (
    <section className="stack-v gap-16">
      <div className="section-head">
        <h2 className="label">GitHub</h2>
        <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="count" style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
          {data
            ? `${data.total.toLocaleString()} contributions in the last year`
            : "Add your GitHub username in lib/data.ts"}
          <NavIcons.arrowUpRight />
        </a>
      </div>
      <div className="graph" role="img" aria-label="GitHub contribution graph">
        {weeks.map((week, i) => (
          <div key={i} className="graph-week">
            {week.map((day) => (
              <div key={day.date} className={`graph-day${day.level ? ` l${Math.min(day.level, 4)}` : ""}`} title={data ? `${day.count} on ${day.date}` : undefined} />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
