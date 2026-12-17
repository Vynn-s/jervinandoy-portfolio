import type { Metadata } from "next";
import { existsSync } from "node:fs";
import path from "node:path";
import { Contributions } from "@/components/contributions";
import { ContactCta } from "@/components/contact";
import { LinkRows } from "@/components/link-rows";
import { Page, PageHeader } from "@/components/page";
import { PhotoStack } from "@/components/photo-stack";
import { PixelName } from "@/components/pixel-name";
import { NavIcons } from "@/components/icons";
import "@/app/styles/pages.css";
import { ABOUT_INTRO, CERTIFICATIONS, ABOUT_PHOTOS, LOCATION, RESUME_PATH, ROLE, SOCIAL_LINKS, WORK, WORK_LINKS } from "@/lib/data";
import { hasResume } from "@/lib/resume";

export const metadata: Metadata = { title: "About", description: "Jervin Andoy is a 4th-year BS Information Systems student: UI/UX designer, web developer, and freelance video editor with 3+ years of client work." };

const contacts = [...WORK_LINKS.filter((l) => l.label === "Email" || l.label === "LinkedIn").reverse(), ...SOCIAL_LINKS];

export default function AboutPage() {
  const photos = ABOUT_PHOTOS.map((src) => (existsSync(path.join(process.cwd(), "public", src)) ? src : null));
  return (
    <Page>
      <PageHeader back={{ href: "/", label: "Home" }} title="About" intro="What I make, how I work, and the video work behind it." />

      <section className="stack-v gap-24">
        {photos.some(Boolean) && <PhotoStack photos={photos} />}
        <div className="identity">
          <div className="stack-v" style={{ gap: 2 }}>
            <span className="identity-name"><PixelName /></span>
            <span className="identity-role">{ROLE} · {LOCATION}</span>
          </div>
        </div>
        {ABOUT_INTRO.map((p, i) => (
          <p key={i} className="lead" style={i === 0 ? { color: "var(--ink)" } : undefined}>{p}</p>
        ))}
        {hasResume() && <a href={RESUME_PATH} download className="btn btn-light" style={{ alignSelf: "flex-start" }}>Download résumé</a>}
      </section>

      <LinkRows title="Contact me" items={contacts} />

      <section className="stack-v gap-16" aria-labelledby="xp">
        <div><p className="section-eyebrow">Experience</p><h2 className="section-title" id="xp">Design and video</h2></div>
        <div>
          {WORK.map((w) => (
            <div key={w.role} className="ab-xp">
              <span className="ab-when">{w.period || w.company}</span>
              <div className="stack-v gap-8">
                <span className="ab-role">{w.role}{w.period && <span> · {w.company}</span>}</span>
                {w.bullets.length > 0 && <ul className="bullets">{w.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
                {w.tags.length > 0 && <span className="stack-v" style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>{w.tags.map((t) => <span key={t} className="pill">{t}</span>)}</span>}
              </div>
            </div>
          ))}
        </div>
      </section>

      {CERTIFICATIONS.length > 0 && (
        <section className="stack-v gap-16" aria-labelledby="certs">
          <div><p className="section-eyebrow">Certification</p><h2 className="section-title" id="certs">Credentials</h2></div>
          <div>
            {CERTIFICATIONS.map((c) => (
              <a key={c.title} href={c.url} target="_blank" rel="noreferrer" className="ab-cert pg-row">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.badge} alt="" loading="lazy" decoding="async" />
                <span className="pg-body"><span className="pg-title">{c.title}</span><span className="pg-sub">{c.issuer}</span></span>
                <span className="pg-go"><NavIcons.arrowUpRight /></span>
              </a>
            ))}
          </div>
        </section>
      )}

      <Contributions />

      <ContactCta />
    </Page>
  );
}
