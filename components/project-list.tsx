import Link from "next/link";
import { NavIcons } from "@/components/icons";
import { screenAlt } from "@/components/screen-alt";
import type { Project } from "@/lib/data";

// One image-led row, shared by Home and /projects.
export function ProjectRow({ project: p }: { project: Project }) {
  const img = p.images?.[0];
  return (
    <Link href={`/projects/${p.slug}`} className="pj">
      {img && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={img} alt={screenAlt(p.title, img)} width={1600} height={1062} className="pj-img" loading="lazy" decoding="async" />
      )}
      <span className="pj-body">
        {p.tag && <span className="pj-tag">{p.tag}</span>}
        <span className="pj-title">{p.title}</span>
        <span className="pj-sum">{p.summary}</span>
      </span>
      <span className="pj-go" aria-hidden="true"><NavIcons.arrowUpRight /></span>
    </Link>
  );
}

// Home: the first project as a framed real screen, the rest as rows.
export function HomeProjects({ projects }: { projects: Project[] }) {
  const [lead, ...rest] = projects;
  if (!lead) return null;
  const img = lead.images![0];
  return (
    <>
      <div className="section-head">
        <h2 className="section-title">Selected work</h2>
        <Link href="/projects" className="home-more">All projects <NavIcons.arrowRight /></Link>
      </div>
      <article className="feature">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img} alt={screenAlt(lead.title, img)} width={1600} height={1062} className="feature-media" loading="lazy" decoding="async" />
        {lead.tag && <p className="feature-meta">{lead.tag}</p>}
        <h3 className="feature-title">{lead.title}</h3>
        <p className="feature-sum">{lead.summary}</p>
        {lead.outcomes?.[0] && <p className="feature-outcome">{lead.outcomes[0]}</p>}
        <Link href={`/projects/${lead.slug}`} className="feature-link">Read the case study <NavIcons.arrowRight /></Link>
      </article>
      {rest.length > 0 && (
        <div className="pj-list">
          {rest.map((p) => <ProjectRow key={p.slug} project={p} />)}
        </div>
      )}
    </>
  );
}
