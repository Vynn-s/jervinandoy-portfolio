import Link from "next/link";
import "./styles/home.css";
import "./styles/projects.css";
import { Capabilities } from "@/components/capabilities";
import { ContactButton, ContactCta } from "@/components/contact";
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

        <h1 className="page-title hero-title">
          {HEADLINE.lead}{" "}
          <span className="accent-text spec">
            {HEADLINE.emphasis}
            <span className="spec-box" aria-hidden="true"><i>Figtree · Accent</i></span>
          </span>
        </h1>

        <p className="lead">
          {INTRO}
        </p>
        <p className="hero-facts">
          <span>{CERTIFICATIONS[0].title}</span>
          <span>{LOCATION} ({TIMEZONE})</span>
        </p>

        <div className="hero-actions">
          <a href="#work" className="btn btn-dark">See the work</a>
          <ContactButton className="underline hero-link">Contact me</ContactButton>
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
          <VideoGallery limit={3} />
        </section>
      )}

      <p className="stack-line">
        Built with {STACK[1].items.slice(0, 3).join(", ")}. <Link href="/stack" className="underline">Full stack</Link>
      </p>

      <ContactCta />
    </Page>
  );
}
