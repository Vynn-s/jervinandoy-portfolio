import Link from "next/link";
import { Capabilities } from "@/components/capabilities";
import { Contributions } from "@/components/contributions";
import { CopyEmail } from "@/components/copy-email";
import { Page } from "@/components/page";
import { PixelName } from "@/components/pixel-name";
import { ProjectList } from "@/components/project-list";
import { VideoGallery } from "@/components/video-gallery";
import {
  CERTIFICATIONS, EMAIL, HEADLINE, INTRO, LOCATION, METRICS, NAME, NICHE, PROJECTS, ROLE, STACK,
} from "@/lib/data";

export default function Home() {
  return (
    <Page>
      <section className="stack-v gap-40">
        <div className="identity">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/avatar.svg" alt={NAME} className="avatar" />
          <div className="stack-v" style={{ gap: 2 }}>
            <span className="identity-name"><PixelName /></span>
            <span className="identity-role">{ROLE} · {LOCATION}</span>
          </div>
        </div>

        <h1 className="page-title">
          {HEADLINE.lead} <span className="serif">{HEADLINE.emphasis}</span>
        </h1>

        <p className="lead">
          {INTRO} <Link href="/about" className="underline">More about me</Link>
        </p>

        <div className="niche">
          <span className="label">Current focus</span>
          <span className="chip chip-dark"><span className="dot" />{NICHE.primary}</span>
          {NICHE.secondary.map((n) => (
            <span key={n} className="chip chip-light">{n}</span>
          ))}
        </div>

        <div className="metrics">
          {METRICS.map((m) => (
            <div key={m.label} className="stack-v gap-4">
              <span className="metric-value">{m.value}</span>
              <span className="metric-label">{m.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="breakout stack-v gap-16">
        <h2 className="label">What I do</h2>
        <Capabilities />
      </section>

      <section id="work" className="stack-v gap-56">
        <ProjectList title="Projects" projects={PROJECTS} />
      </section>

      <section className="breakout stack-v gap-16">
        <div className="section-head">
          <h2 className="label">Video &amp; motion</h2>
          <Link href="/work" className="count">View all</Link>
        </div>
        <VideoGallery limit={4} />
      </section>

      <section className="stack-v gap-16">
        <div className="section-head">
          <h2 className="label">Stack</h2>
          <Link href="/stack" className="count">View all</Link>
        </div>
        <div className="stack-v">
          {STACK.map((g) => (
            <div key={g.category} className="kv">
              <span>{g.category}</span>
              <span>{g.items.join(", ")}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="stack-v gap-16">
        <h2 className="label">Certification</h2>
        <div className="stack-v">
          {CERTIFICATIONS.map((c) => (
            <a key={c.title} href={c.url} target="_blank" rel="noreferrer" className="row">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.badge} alt="" className="thumb" style={{ objectFit: "contain", objectPosition: "center" }} />
              <span className="row-body">
                <span className="row-title">{c.title}</span>
                <span className="row-sub">{c.issuer}</span>
              </span>
            </a>
          ))}
        </div>
      </section>

      <Contributions />

      <section className="cta">
        <h2 className="cta-title">Have something to design, build or edit?</h2>
        <p className="lead">Internships, jobs and freelance work are all welcome.</p>
        <CopyEmail href={`mailto:${EMAIL}`} className="btn btn-dark">Copy my email</CopyEmail>
      </section>
    </Page>
  );
}
