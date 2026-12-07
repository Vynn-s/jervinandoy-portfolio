import type { Metadata } from "next";
import { existsSync } from "node:fs";
import path from "node:path";
import { ContactCta } from "@/components/contact";
import { LinkRows } from "@/components/link-rows";
import { Page, PageHeader } from "@/components/page";
import { PhotoStack } from "@/components/photo-stack";
import { PixelName } from "@/components/pixel-name";
import { ABOUT_INTRO, ABOUT_PHOTOS, LOCATION, RESUME_PATH, ROLE, SOCIAL_LINKS, WORK, WORK_LINKS } from "@/lib/data";
import { hasResume } from "@/lib/resume";

export const metadata: Metadata = { title: "About" };

const contacts = [...WORK_LINKS.filter((l) => l.label === "Email" || l.label === "LinkedIn").reverse(), ...SOCIAL_LINKS];

export default function AboutPage() {
  const photos = ABOUT_PHOTOS.map((src) => (existsSync(path.join(process.cwd(), "public", src)) ? src : null));
  return (
    <Page>
      <PageHeader back={{ href: "/", label: "Home" }} title="More about me" />

      <section className="stack-v gap-24">
        {photos.some(Boolean) && <PhotoStack photos={photos} />}
        <div className="identity">
          <div className="stack-v" style={{ gap: 2 }}>
            <span className="identity-name"><PixelName /></span>
            <span className="identity-role">{ROLE} · {LOCATION}</span>
          </div>
        </div>
        {ABOUT_INTRO.map((p, i) => (
          <p key={i} className="lead">{p}</p>
        ))}
        {hasResume() && <a href={RESUME_PATH} download className="btn btn-light" style={{ alignSelf: "flex-start" }}>Download résumé</a>}
      </section>

      <LinkRows title="Contact me" items={contacts} />

      <section className="stack-v gap-16">
        <h2 className="label">Experience</h2>
        <div className="stack-v">
          {WORK.map((w) => (
            <div key={w.role} className="stack-v gap-16" style={{ padding: "18px 0", borderTop: "1px solid var(--line)" }}>
              <div className="section-head">
                <span className="row-title">{w.role} <span style={{ color: "var(--muted)" }}>· {w.company}</span></span>
                <span className="count">{w.period}</span>
              </div>
              {w.bullets.length > 0 && <ul className="bullets">{w.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
              {w.tags.length > 0 && <span className="row-sub">{w.tags.join(" · ")}</span>}
            </div>
          ))}
        </div>
      </section>

      <ContactCta />
    </Page>
  );
}
