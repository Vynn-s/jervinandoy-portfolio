import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { Carousel } from "@/components/carousel";
import { QueueMockup } from "@/components/case-study/queue-mockup";
import { RoleFlow } from "@/components/case-study/role-flow";
import { NavIcons } from "@/components/icons";
import { Page } from "@/components/page";
import { PROJECTS, getProject, type Project } from "@/lib/data";
import "@/app/styles/case-study.css";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  return { title: project?.title ?? "Project", description: project?.soon ? undefined : project?.summary, ...(project?.soon && { robots: { index: false } }) };
}

// The next finished project in list order, wrapping round; unfinished ones are skipped.
function nextProject(slug: string) {
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  const ordered = [...PROJECTS.slice(i + 1), ...PROJECTS.slice(0, i)];
  return ordered.find((p) => !p.soon);
}

function Facts({ project }: { project: Project }) {
  const facts: [string, string][] = [
    ["Type", [project.client?.label ?? project.client?.name ?? project.tag, project.badge?.label].filter(Boolean).join(" · ")],
    ["My role", project.role ?? ""],
    ["Method", project.method?.name ?? ""],
    ["Status", project.soon ? "Case study in progress" : ""],
  ];
  return (
    <dl className="cs-facts">
      {facts.filter(([, v]) => v).map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function Section({ title, intro, breakout, children }: { title: string; intro?: string; breakout?: boolean; children: React.ReactNode }) {
  return (
    <section className={breakout ? "cs-section breakout" : "cs-section"}>
      <h2 className="section-title">{title}</h2>
      {intro && <p className="lead">{intro}</p>}
      {children}
    </section>
  );
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const next = nextProject(project.slug);
  // A single detail line only repeats the summary shown in the header.
  const overview = project.details && project.details.length > 1 ? project.details : undefined;
  const flagship = PROJECTS.find((p) => p.method && p.slug !== project.slug);
  const links = [
    project.client?.href && { href: project.client.href, label: "Visit" },
    project.href && { href: project.href, label: project.href.includes("github.com") ? "Source code" : "Landing page" },
  ].filter((l): l is { href: string; label: string } => Boolean(l));

  return (
    <Page>
      <header className="cs-header">
        <div className="cs-progress" aria-hidden="true" />
        <Link href="/projects" className="back">
          <NavIcons.arrowLeft />
          All projects
        </Link>
        <h1 className="page-title cs-title">{project.title}</h1>
        {!project.soon && <p className="lead cs-summary">{project.summary}</p>}
        <Facts project={project} />
        {links.length > 0 && (
          <div className="cs-links">
            {links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="btn btn-light">
                {l.label} <NavIcons.arrowUpRight />
              </a>
            ))}
          </div>
        )}
      </header>

      {project.soon ? (
        <section className="cs-pending">
          <h2 className="section-title">This write-up is still being put together.</h2>
          <p className="lead">
            It will cover the problem, the design decisions and the screens once they are ready to share.
            {flagship && " In the meantime, the " + flagship.title + " case study shows the full process, from user roles to evaluation."}
          </p>
          {flagship && (
            <Link href={`/projects/${flagship.slug}`} className="btn btn-dark" style={{ alignSelf: "flex-start" }}>
              Read the {flagship.title} case study <NavIcons.arrowRight />
            </Link>
          )}
        </section>
      ) : (
        <>
          {project.images?.length ? (
            <Section title="Screens" breakout>
              <div className="gallery">
                <Carousel images={project.images} title={project.title} shared={`shot-${project.slug}`} />
                {project.imageNote && <p className="shot-note">{project.imageNote}</p>}
              </div>
            </Section>
          ) : null}

          {project.outcomes?.length ? (
            <Section title="Results">
              <ul className="bullets cs-results">{project.outcomes.map((o) => <li key={o}>{o}</li>)}</ul>
            </Section>
          ) : null}

          {project.slug === "cathedralflow" && <QueueMockup />}

          {overview ? (
            <Section title="Overview">
              {overview.map((p, i) => <p key={i} className="lead">{p}</p>)}
            </Section>
          ) : null}

          {project.flow?.length ? (
            <Section
              title="Workflow"
              intro={`Each step is handled by: ${[...new Set(project.flow.map((s) => s.role))].join(", ")}. Stage names below are illustrative.`}
            >
              <RoleFlow steps={project.flow} />
            </Section>
          ) : project.features?.length ? (
            <Section title="Features">
              <ul className="bullets">{project.features.map((f) => <li key={f}>{f}</li>)}</ul>
            </Section>
          ) : null}

          {project.video ? (
            <Section title="In use" breakout>
              <div className="gallery">
                <video className="demo-video" src={project.video.src} poster={project.video.poster} controls muted playsInline preload="none" />
                {project.video.note && <p className="shot-note">{project.video.note}</p>}
              </div>
            </Section>
          ) : null}

          {project.highlights?.length ? (
            <Section title="Highlights">
              <ul className="bullets">{project.highlights.map((f) => <li key={f}>{f}</li>)}</ul>
            </Section>
          ) : null}

          {project.method && (
            <Section title="Method">
              <p className="lead">
                Built with <span className="cs-accent">{project.method.name}</span>. {project.method.note}
              </p>
              {project.method.lenses?.length ? (
                <>
                  <p className="cs-sub">Evaluated through {project.method.lenses.length} lenses:</p>
                  <dl className="cs-lenses">
                    {project.method.lenses.map((l) => (
                      <div key={l.name}>
                        <dt>{l.name}</dt>
                        <dd>
                          <span className="cs-asks">{l.asks}</span>
                          {l.measures}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </>
              ) : null}
            </Section>
          )}

          {project.techStack?.length ? (
            <Section title="Built with">
              <div className="cs-stack">
                {project.techStack.map((g) => (
                  <div key={g.category} className="cs-layer">
                    <h3>{g.category}</h3>
                    <ul>{g.items.map((t) => <li key={t} className="pill">{t}</li>)}</ul>
                    {g.host && <p className="cs-host">Hosted on {g.host}</p>}
                  </div>
                ))}
              </div>
            </Section>
          ) : null}

          {!overview && !project.images?.length && !project.features?.length && !project.flow?.length && !project.method && !project.techStack?.length && (
            <p className="placeholder">The full write-up for this project is on its way.</p>
          )}
        </>
      )}

      {next && (
        <nav aria-label="Next project">
          <Link href={`/projects/${next.slug}`} className="cs-next">
            {next.images?.[0] && (
              // Same name as the next page's first screen, so the thumbnail grows into it.
              <ViewTransition name={`shot-${next.slug}`} share="morph">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={next.images[0]} alt="" width={1600} height={1062} className="cs-next-img" loading="lazy" decoding="async" />
              </ViewTransition>
            )}
            <span className="cs-next-body">
              <span className="cs-next-title"><span className="cs-next-up">Up next</span> {next.title}</span>
              <span className="cs-next-sum">{next.summary}</span>
            </span>
            <span className="cs-next-go"><NavIcons.arrowRight /></span>
          </Link>
        </nav>
      )}
    </Page>
  );
}
