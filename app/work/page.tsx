import type { Metadata } from "next";
import { Page, PageHeader } from "@/components/page";
import { VideoGallery } from "@/components/video-gallery";

export const metadata: Metadata = { title: "Video & motion" };

export default function WorkPage() {
  return (
    <Page>
      <div className="breakout stack-v gap-56">
        <PageHeader back={{ href: "/", label: "Home" }} title="Video & motion" intro="Video edits and motion graphics, wide and vertical." />
        <VideoGallery filters />
      </div>
    </Page>
  );
}
