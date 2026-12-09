import { ContactButton } from "@/components/contact";
import { NavIcons, SocialIcon } from "@/components/icons";
import type { LinkItem } from "@/lib/data";
import "@/app/styles/pages.css";

// One row per way to reach you: logo, name, detail. The email row opens the contact pop-up.
export function LinkRows({ title, items }: { title: string; items: LinkItem[] }) {
  return (
    <section className="stack-v gap-16">
      <h2 className="section-title">{title}</h2>
      <div className="stack-v">
        {items.map((l) => {
          const body = (
            <>
              <span className="lk-tile"><SocialIcon name={l.icon} /></span>
              <span className="pg-body">
                <span className="pg-title">{l.label}</span>
                {l.detail && <span className="pg-sub">{l.detail}</span>}
              </span>
              <span className="pg-go"><NavIcons.arrowUpRight /></span>
            </>
          );
          return l.href.startsWith("mailto:") ? (
            <ContactButton key={l.label} className="pg-row">{body}</ContactButton>
          ) : (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="pg-row">{body}</a>
          );
        })}
      </div>
    </section>
  );
}
