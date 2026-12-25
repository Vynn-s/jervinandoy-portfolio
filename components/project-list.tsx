import Link from "next/link";
import { ViewTransition } from "react";
import { NavIcons } from "@/components/icons";
import { PinnedStory } from "@/components/pinned-story";
import { screenAlt } from "@/components/screen-alt";
import type { Project } from "@/lib/data";

// The project's first screen, named for the shared-element morph into its case study (one per page).
function Shot({ project: p, className }: { project: Project; className: string }) {
  const img = p.images![0];
  return (
    <ViewTransition name={`shot-${p.slug}`} share="morph" default="none">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={img} alt={screenAlt(p.title, img)} width={1600} height={1062} className={className} loading="lazy" decoding="async" />
    </ViewTransition>
  );
}

// One image-led row for /projects.
export function ProjectRow({ project: p }: { project: Project }) {
  return (
    <Link href={`/projects/${p.slug}`} className="pj">
      {p.images?.length ? <Shot project={p} className="pj-img" /> : null}
      <span className="pj-body">
        <span className="pj-title">{p.title}</span>
        <span className="pj-sum">{p.summary}</span>
        {p.tag && <span className="pj-tag">{p.tag}</span>}
      </span>
      <span className="pj-go" aria-hidden="true"><NavIcons.arrowUpRight /></span>
    </Link>
  );
}

// Home: a project with `story` plays as the pinned sequence; the rest are editorial spreads.
export function HomeProjects({ projects }: { projects: Project[] }) {
  if (!projects.length) return null;
  return (
    <>
      <div className="section-head">
        <h2 className="section-title">Selected work</h2>
        <Link href="/projects" className="home-more">All projects <NavIcons.arrowRight /></Link>
      </div>
      {projects.map((p) => p.story?.length ? <PinnedStory key={p.slug} project={p} /> : (
        <Link key={p.slug} href={`/projects/${p.slug}`} className="spread">
          <div className="spread-media"><Shot project={p} className="spread-img" /></div>
          <div className="spread-body">
            <h3 className="spread-title">{p.title}</h3>
            <p className="spread-sum">{p.summary}</p>
            {p.tag && <p className="spread-tag">{p.tag}</p>}
            <span className="spread-more">View project <NavIcons.arrowRight /></span>
          </div>
        </Link>
      ))}
    </>
  );
}
