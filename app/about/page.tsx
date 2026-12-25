import type { Metadata } from "next";
import Link from "next/link";
import { existsSync } from "node:fs";
import path from "node:path";
import { Contributions } from "@/components/contributions";
import { ContactCta } from "@/components/contact";
import { Page } from "@/components/page";
import { PixelName } from "@/components/pixel-name";
import { PhotoStack } from "@/components/photo-stack";
import { NavIcons } from "@/components/icons";
import "@/app/styles/pages.css";
import { ABOUT_INTRO, ABOUT_PHOTOS, CERTIFICATIONS, LOCATION, PORTRAIT_PATH, RESUME_PATH, ROLE, TIMEZONE, WORK } from "@/lib/data";
import { hasResume } from "@/lib/resume";

export const metadata: Metadata = { title: "About", description: "About Jervin Andoy: a UI/UX designer and developer, 4th-year BS Information Systems student, and freelance video editor for 3+ years." };

export default function AboutPage() {
  const photos = ABOUT_PHOTOS.map((src) => (existsSync(path.join(process.cwd(), "public", src)) ? src : null));
  return (
    <Page>
      <header className="stack-v page-header">
        <Link href="/" className="back"><NavIcons.arrowLeft />Home</Link>
        <div className="id-card">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={existsSync(path.join(process.cwd(), "public", PORTRAIT_PATH)) ? PORTRAIT_PATH : "/avatar.svg"} alt="" width={120} height={120} className="id-photo" />
          <div className="stack-v gap-8">
            <h1 className="page-title"><PixelName /></h1>
            <p className="id-role">{ROLE}</p>
            <p className="id-facts"><span>4th-year Information Systems</span><span>{LOCATION} ({TIMEZONE})</span></p>
          </div>
        </div>
      </header>

      <section className="stack-v gap-24">
        {photos.some(Boolean) && <PhotoStack photos={photos} />}
        {ABOUT_INTRO.map((p, i) => (
          <p key={i} className="lead" style={i === 0 ? { color: "var(--ink)" } : undefined}>{p}</p>
        ))}
        {hasResume() && <a href={RESUME_PATH} download className="btn btn-light" style={{ alignSelf: "flex-start" }}>Download résumé</a>}
      </section>

      <section className="stack-v gap-16" aria-labelledby="xp">
        <h2 className="section-title" id="xp">Experience</h2>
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
          <h2 className="section-title" id="certs">Credentials</h2>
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
