import { ContactButton } from "@/components/contact";
import { NavIcons, SocialIcon } from "@/components/icons";
import type { LinkItem } from "@/lib/data";

// One row per way to reach you: logo, name, detail. The email row opens the contact pop-up.
export function LinkRows({ title, items }: { title: string; items: LinkItem[] }) {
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
            <ContactButton key={l.label} className="row">{body}</ContactButton>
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
