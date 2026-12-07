import type { Metadata } from "next";
import { CopyEmail } from "@/components/copy-email";
import { NavIcons, SocialIcon } from "@/components/icons";
import { Page, PageHeader } from "@/components/page";
import { WORK_LINKS, type LinkItem } from "@/lib/data";

export const metadata: Metadata = { title: "Links" };

function LinkRows({ title, items }: { title: string; items: LinkItem[] }) {
  return (
    <section className="stack-v gap-16">
      <h2 className="label">{title}</h2>
      <div className="stack-v">
        {items.map((l) => {
          const body = (
            <>
              <span style={{ width: 40, height: 40, borderRadius: 10, background: "var(--tile)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <SocialIcon name={l.icon} />
              </span>
              <span className="row-body">
                <span className="row-title">{l.label}</span>
                {l.detail && <span className="row-sub">{l.detail}</span>}
              </span>
              <span className="row-tag"><NavIcons.arrowUpRight /></span>
            </>
          );
          return l.href.startsWith("mailto:") ? (
            <CopyEmail key={l.label} href={l.href} className="row">{body}</CopyEmail>
          ) : (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="row">
              {body}
            </a>
          );
        })}
      </div>
    </section>
  );
}

export default function LinksPage() {
  return (
    <Page>
      <PageHeader back={{ href: "/", label: "Home" }} title="Links" intro="Where to find me online." />
      <LinkRows title="Work" items={WORK_LINKS} />
    </Page>
  );
}
