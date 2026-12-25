import type { Metadata } from "next";
import { LinkRows } from "@/components/link-rows";
import { Page, PageHeader } from "@/components/page";
import { COMMUNITY_LINKS, SOCIAL_LINKS, WORK_LINKS } from "@/lib/data";

export const metadata: Metadata = { title: "Links", description: "Email, LinkedIn and GitHub for Jervin Andoy, a UI/UX designer and developer based in the Philippines (GMT+8)." };

export default function LinksPage() {
  return (
    <Page>
      <PageHeader back={{ href: "/", label: "Home" }} title="Links" intro="Where to find me. Email is the quickest." />
      <LinkRows title="Profiles" items={WORK_LINKS} />
      {SOCIAL_LINKS.length > 0 && <LinkRows title="Social" items={SOCIAL_LINKS} />}
      {COMMUNITY_LINKS.length > 0 && <LinkRows title="Community" items={COMMUNITY_LINKS} />}
    </Page>
  );
}
