import type { Metadata } from "next";
import { Page, PageHeader } from "@/components/page";
import { ProjectRow } from "@/components/project-list";
import { PROJECTS } from "@/lib/data";
import "@/app/styles/projects.css";

export const metadata: Metadata = { title: "Projects", description: "Projects by Jervin Andoy: CathedralFlow, a venue booking app; LUV, an offline-first logbook; and Fitted, an iPhone outfit app. With screens and stack." };

const real = PROJECTS.filter((p) => !p.soon);
const soon = PROJECTS.filter((p) => p.soon);

export default function ProjectsPage() {
  return (
    <Page>
      <PageHeader back={{ href: "/", label: "Home" }} title="Projects" intro="School, personal and family projects, with notes on how each one works." />
      <section className="stack-v gap-16" aria-label="Projects">
        <div className="section-head">
          <h2 className="section-title">Case studies</h2>
          <span className="count">{real.length}</span>
        </div>
        <div className="pj-list">
          {real.map((p) => <ProjectRow key={p.slug} project={p} />)}
        </div>
      </section>
      {soon.length > 0 && (
        <section className="stack-v gap-16" aria-labelledby="soon">
          <h2 className="section-title" id="soon">Write-ups to come</h2>
          <ul className="pj-soon">
            {soon.map((p) => <li key={p.slug}><strong>{p.title}</strong><span>{p.summary}</span></li>)}
          </ul>
        </section>
      )}
    </Page>
  );
}
