import { GITHUB_URL, NAME, ROLE, WORK_LINKS } from "@/lib/data";
import { siteUrl } from "@/lib/site";

export function JsonLd() {
  const linkedin = WORK_LINKS.find((l) => l.icon === "linkedin")?.href;
  const data = { "@context": "https://schema.org", "@type": "Person", name: NAME, jobTitle: ROLE, url: siteUrl(), sameAs: [GITHUB_URL, linkedin].filter(Boolean) };
  // "<" escaped so content can never close the script tag.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
