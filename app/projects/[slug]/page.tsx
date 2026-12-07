import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Carousel } from "@/components/carousel";
import { NavIcons } from "@/components/icons";
import { Page, PageHeader } from "@/components/page";
import { PROJECTS, getProject } from "@/lib/data";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  return { title: project?.title ?? "Project" };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const hasContent = Boolean(project.details?.length || project.features?.length || project.images?.length);

  return (
    <Page>
      <PageHeader
        back={{ href: "/projects", label: "All projects" }}
        title={project.title}
        intro={project.summary}
      />

      <div className="stack-v gap-40">
        {(project.tag || project.client || project.href) && (
          <div className="client">
            {project.client?.avatarSrc && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={project.client.avatarSrc} alt="" />
            )}
            <div className="row-body">
              <span className="row-title">{project.client?.label ?? project.client?.name ?? (project.kind === "client" ? "Client project" : "Personal project")}</span>
              {project.tag && (
                <span className="row-sub">
                  {project.tag}
                  {project.badge && (
                    <span className="soon" tabIndex={project.badge.tip ? 0 : undefined}>
                      {project.badge.label}
                      {project.badge.tip && <span role="tooltip" className="tip">{project.badge.tip}</span>}
                    </span>
                  )}
                </span>
              )}
            </div>
            {project.client?.href && (
              <a href={project.client.href} target="_blank" rel="noreferrer" className="back">
                Visit <NavIcons.arrowUpRight />
              </a>
            )}
            {project.href && (
              <a href={project.href} target="_blank" rel="noreferrer" className="back">
                Landing page <NavIcons.arrowUpRight />
              </a>
            )}
          </div>
        )}

        {project.images?.length ? (
          <div className="gallery">
            <Carousel images={project.images} alt={`${project.title} screenshot`} />
            {project.imageNote && <p className="shot-note">{project.imageNote}</p>}
          </div>
        ) : project.imageNote ? (
          <p className="placeholder">{project.imageNote}</p>
        ) : null}

        {project.details?.length ? (
          <section className="stack-v gap-16">
            <h2 className="label">Overview</h2>
            {project.details.map((p, i) => (
              <p key={i} className="lead">{p}</p>
            ))}
          </section>
        ) : null}

        {project.features?.length ? (
          <section className="stack-v gap-16">
            <h2 className="label">Features</h2>
            <ul className="bullets">{project.features.map((f) => <li key={f}>{f}</li>)}</ul>
          </section>
        ) : null}

        {project.highlights?.length ? (
          <section className="stack-v gap-16">
            <h2 className="label">Highlights</h2>
            <ul className="bullets">{project.highlights.map((f) => <li key={f}>{f}</li>)}</ul>
          </section>
        ) : null}

        {project.techStack?.length ? (
          <section className="stack-v gap-16">
            <h2 className="label">Built with</h2>
            <div className="stack-v">
              {project.techStack.map((g) => (
                <div key={g.category} className="kv">
                  <span>{g.category}</span>
                  <span>{g.items.join(", ")}</span>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {!hasContent && <p className="placeholder">Write-up coming soon.</p>}
      </div>
    </Page>
  );
}
