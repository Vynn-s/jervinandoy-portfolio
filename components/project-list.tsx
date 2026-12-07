"use client";

import Link from "next/link";
import { useState } from "react";
import type { Project } from "@/lib/data";

export function ProjectRow({ project, faded = false }: { project: Project; faded?: boolean }) {
  const cover = project.images?.[0];
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`row${faded ? " row-faded" : ""}`}
      aria-hidden={faded || undefined}
      tabIndex={faded ? -1 : undefined}
    >
      {cover ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={cover} alt="" className="thumb" />
      ) : (
        <div className="thumb thumb-initial" aria-hidden="true">{project.title[0]}</div>
      )}
      <div className="row-body">
        <span className="row-title">
          {project.title}
          {project.soon && <span className="soon">Soon</span>}
        </span>
        <span className="row-sub">{project.summary}</span>
      </div>
      {project.tag && <span className="row-tag">{project.tag}</span>}
    </Link>
  );
}

// Shows `visible` rows, fades the next one, and reveals the rest on demand.
export function ProjectList({
  title,
  projects,
  visible = 2,
  collapsible = true,
}: {
  title: string;
  projects: Project[];
  visible?: number;
  collapsible?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const canCollapse = collapsible && projects.length > visible;
  const shown = !canCollapse || open ? projects : projects.slice(0, visible + 1);
  const hidden = projects.length - visible;

  return (
    <div className="stack-v gap-16">
      <div className="section-head">
        <h2 className="label">{title}</h2>
        <span className="count">{String(projects.length).padStart(2, "0")}</span>
      </div>
      <div className="stack-v">
        {shown.map((p, i) => (
          <ProjectRow key={p.slug} project={p} faded={canCollapse && !open && i === visible} />
        ))}
      </div>
      {canCollapse && (
        <button type="button" className="more-btn" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
          {open ? "Show less" : `+ ${hidden} more`}
        </button>
      )}
    </div>
  );
}
