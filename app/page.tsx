import Link from "next/link";
import "./styles/home.css";
import { Capabilities } from "@/components/capabilities";
import { Contributions } from "@/components/contributions";
import { ContactButton, ContactCta } from "@/components/contact";
import { NavIcons } from "@/components/icons";
import { Page } from "@/components/page";
import { ProofStrip } from "@/components/proof-strip";
import { PixelName } from "@/components/pixel-name";
import { HomeProjects } from "@/components/project-list";
import { VideoGallery } from "@/components/video-gallery";
import {
  CERTIFICATIONS, HEADLINE, INTRO, LOCATION, PROJECTS, ROLE, STACK, TIMEZONE, VIDEOS,
} from "@/lib/data";

export default function Home() {
  return (
    <Page>
      <section className="hero">
        <div className="identity">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/avatar.svg" alt="" className="avatar" />
          <div className="stack-v" style={{ gap: 2 }}>
            <span className="identity-name"><PixelName /></span>
            <span className="identity-role">{ROLE}</span>
          </div>
        </div>

        <h1 className="page-title">
          {HEADLINE.lead}{" "}
          <span className="accent-text spec">
            {HEADLINE.emphasis}
            <span className="spec-box" aria-hidden="true"><i>Figtree · Accent</i></span>
          </span>
        </h1>

        <p className="lead">
          {INTRO} <Link href="/about" className="underline">More about me</Link>
        </p>
        <p className="hero-facts">
          <span>{CERTIFICATIONS[0].title}</span>
          <span>{LOCATION} ({TIMEZONE})</span>
        </p>

        <div className="hero-actions">
          <ContactButton className="btn btn-dark">Contact me</ContactButton>
          <a href="#work" className="btn btn-light">See the work</a>
        </div>
      </section>

      <ProofStrip />

      <section id="work" className="home-sec" style={{ scrollMarginTop: 24 }}>
        <HomeProjects projects={PROJECTS.filter((p) => !p.soon && p.images?.length)} />
      </section>

      <section className="breakout home-sec">
        <h2 className="section-title">What I do</h2>
        <Capabilities />
      </section>

      {VIDEOS.length > 0 && (
        <section className="breakout home-sec">
          <div className="section-head">
            <h2 className="section-title">Video &amp; motion</h2>
            <Link href="/work" className="home-more">View all</Link>
          </div>
          <VideoGallery limit={4} />
        </section>
      )}

      <section className="home-sec home-stack">
        <div className="section-head">
          <h2 className="section-title">Stack</h2>
          <Link href="/stack" className="home-more">Full stack <NavIcons.arrowRight /></Link>
        </div>
        <div className="stack-v">
          {STACK.map((g) => (
            <div key={g.category} className="kv">
              <span>{g.category}</span>
              <span>{g.items.join(", ")}</span>
            </div>
          ))}
          {CERTIFICATIONS.map((c) => (
            <a key={c.title} href={c.url} target="_blank" rel="noreferrer" className="home-cert">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.badge} alt="" loading="lazy" decoding="async" />
              <span className="row-body">
                <span className="row-title">{c.title}</span>
                <span className="row-sub">{c.issuer}</span>
              </span>
              <NavIcons.arrowUpRight />
            </a>
          ))}
        </div>
      </section>

      <Contributions />

      <ContactCta />
    </Page>
  );
}
