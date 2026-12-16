import type { Metadata } from "next";
import { LinkRows } from "@/components/link-rows";
import { Page, PageHeader } from "@/components/page";
import { COMMUNITY_LINKS, SOCIAL_LINKS, WORK_LINKS } from "@/lib/data";

export const metadata: Metadata = { title: "Links", description: "Contact Jervin Andoy: email, LinkedIn, and GitHub." };

export default function LinksPage() {
  return (
    <Page>
      <PageHeader back={{ href: "/", label: "Home" }} title="Links" intro="Find me online. Email opens a quick contact pop-up." />
      <LinkRows title="Work" items={WORK_LINKS} />
      {SOCIAL_LINKS.length > 0 && <LinkRows title="Social" items={SOCIAL_LINKS} />}
      {COMMUNITY_LINKS.length > 0 && <LinkRows title="Community" items={COMMUNITY_LINKS} />}
    </Page>
  );
}
