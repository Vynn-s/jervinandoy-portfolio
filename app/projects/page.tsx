import type { Metadata } from "next";
import { Page, PageHeader } from "@/components/page";
import { ProjectRow } from "@/components/project-list";
import { PROJECTS } from "@/lib/data";
import "@/app/styles/projects.css";

export const metadata: Metadata = { title: "Projects", description: "Case studies by Jervin Andoy: an offline-first logbook PWA, an iPhone outfit app, and a cathedral workflow system, with screens, stack and results." };

const real = PROJECTS.filter((p) => !p.soon);
const soon = PROJECTS.filter((p) => p.soon);

export default function ProjectsPage() {
  return (
    <Page>
      <PageHeader back={{ href: "/", label: "Home" }} title="Projects" intro="Case studies with screens, stack, and the reasoning behind each design." />
      <section className="stack-v gap-16" aria-label="Projects">
        <div className="section-head">
          <h2 className="section-title">Built and documented</h2>
          <span className="count">{real.length}</span>
        </div>
        <div className="pj-list">
          {real.map((p) => <ProjectRow key={p.slug} project={p} />)}
        </div>
      </section>
      {soon.length > 0 && (
        <p className="pj-soon">Still being written up: {soon.map((p) => p.title).join(", ")}.</p>
      )}
    </Page>
  );
}
