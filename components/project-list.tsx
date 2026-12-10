import Link from "next/link";
import { DitherBanner } from "@/components/dither-banner";
import { NavIcons } from "@/components/icons";
import type { Project } from "@/lib/data";

// Home: the lead project in full, the rest as one-line rows.
export function HomeProjects({ projects }: { projects: Project[] }) {
  const [lead, ...rest] = projects;
  if (!lead) return null;
  const roles = lead.features?.[0]?.replace(/ roles$/, "").split(/, (?:and )?/) ?? [];
  const stack = lead.techStack?.flatMap((g) => g.items).slice(0, 7).join(" \u00b7 ");
  return (
    <>
      <div className="section-head">
        <h2 className="section-title">Selected work</h2>
        <Link href="/projects" className="home-more">All projects <NavIcons.arrowRight /></Link>
      </div>
      <article className="feature">
        <DitherBanner />
        <div className="feature-head">
          <h3 className="feature-title">{lead.title}</h3>
          {lead.tag && <span className="feature-tag">{lead.tag}</span>}
        </div>
        <p className="feature-sum">{lead.summary}</p>
        {lead.details?.[0] && <p>{lead.details[0]}</p>}
        {roles.length > 0 && (
          <ul className="feature-roles" aria-label="User roles">
            {roles.map((r) => <li key={r} className="pill">{r}</li>)}
          </ul>
        )}
        {stack && <p className="feature-stack">{stack}</p>}
        <Link href={`/projects/${lead.slug}`} className="feature-link">Read the project <NavIcons.arrowRight /></Link>
      </article>
      <div className="proj-lines">
        {rest.map((p) => (
          <Link key={p.slug} href={`/projects/${p.slug}`} className="proj-line">
            <span className="proj-line-title">{p.title}</span>
            <span className="proj-line-sub">{p.summary}</span>
            {p.tag && <span className="row-tag">{p.tag}</span>}
          </Link>
        ))}
      </div>
    </>
  );
}
