import type { Metadata } from "next";
import { ContactButton } from "@/components/contact";
import { NavIcons } from "@/components/icons";
import { Page, PageHeader } from "@/components/page";
import { Timeline } from "@/components/timeline";
import { VideoGallery } from "@/components/video-gallery";
import { VIDEOS } from "@/lib/data";
import "@/app/styles/pages.css";

export const metadata: Metadata = { title: "Video & motion", description: "Promo and brand ad videos edited by Jervin Andoy for real clients, plus spec ad concepts. Hover to preview, click to watch." };

export default function WorkPage() {
  return (
    <Page>
      <div className="breakout stack-v gap-56">
        <PageHeader back={{ href: "/", label: "Home" }} title="Video & motion" intro="Promo and brand ads for real clients, plus a few spec concepts." />
        {VIDEOS.length ? (
          <VideoGallery filters />
        ) : (
          <section className="vid-empty" aria-label="Video samples">
            <Timeline />
            <div className="vid-copy">
              <h2 className="section-title">3+ years of freelance video editing.</h2>
              <p className="lead">No reel is published here yet. Samples on request.</p>
              <div className="vid-tags"><span className="pill">Short-form edits</span><span className="pill">Motion pacing</span></div>
            </div>
            <div className="vid-actions">
              <ContactButton className="btn btn-dark">Ask for samples <NavIcons.arrowRight /></ContactButton>
            </div>
          </section>
        )}
      </div>
    </Page>
  );
}
