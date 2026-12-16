import type { Metadata } from "next";
import Link from "next/link";
import { NavIcons } from "@/components/icons";
import { Page, PageHeader } from "@/components/page";
import { PROJECTS } from "@/lib/data";
import "@/app/styles/pages.css";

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
        <div>
          {real.map((p) => {
            const tech = p.techStack?.flatMap((t) => t.items).slice(0, 6) ?? [];
            return (
              <Link key={p.slug} href={`/projects/${p.slug}`} className="pj">
                <span className="pj-tag">{p.tag}</span>
                <span>
                  <span className="pj-title">{p.title}</span>
                  <span className="pj-sum" style={{ display: "block" }}>{p.summary}</span>
                  {tech.length > 0 && <span className="pj-stack">{tech.map((t) => <span key={t} className="pill">{t}</span>)}</span>}
                </span>
                <span className="pg-go pj-go"><NavIcons.arrowUpRight /></span>
                {p.images?.[0] && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.images[0]} alt="" className="pj-img" loading="lazy" decoding="async" />
                )}
              </Link>
            );
          })}
        </div>
      </section>
      {soon.length > 0 && (
        <p className="pj-soon">Still being written up: {soon.map((p) => p.title).join(", ")}.</p>
      )}
    </Page>
  );
}
