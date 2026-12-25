import Link from "next/link";
import "./styles/home.css";
import "./styles/projects.css";
import { Capabilities } from "@/components/capabilities";
import { ContactCta } from "@/components/contact";
import { Hero } from "@/components/hero";
import { NavIcons } from "@/components/icons";
import { Page } from "@/components/page";
import { ProofStrip } from "@/components/proof-strip";
import { HomeProjects } from "@/components/project-list";
import { VideoGallery } from "@/components/video-gallery";
import { PROJECTS, VIDEOS } from "@/lib/data";

export default function Home() {
  return (
    <Page>
      <Hero />

      <ProofStrip />

      <section id="work" className="breakout home-sec" style={{ scrollMarginTop: 24 }}>
        <HomeProjects projects={PROJECTS.filter((p) => !p.soon && p.images?.length).slice(0, 3)} />
      </section>

      <section className="breakout home-sec">
        <div className="section-head">
          <h2 className="section-title">What I do</h2>
          <Link href="/stack" className="home-more">Tools I use <NavIcons.arrowRight /></Link>
        </div>
        <Capabilities />
      </section>

      {VIDEOS.length > 0 && (
        <section className="breakout home-sec home-clips">
          <div className="section-head">
            <h2 className="section-title">Video &amp; motion</h2>
            <Link href="/work" className="home-more">All {VIDEOS.length} videos <NavIcons.arrowRight /></Link>
          </div>
          <VideoGallery limit={4} />
        </section>
      )}

      <ContactCta />
    </Page>
  );
}
