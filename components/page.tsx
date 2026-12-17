import Link from "next/link";
import { ContactButton } from "@/components/contact";
import { NavIcons } from "@/components/icons";
import { COMMUNITY_LINKS, NAME, SOCIAL_LINKS, WORK_LINKS } from "@/lib/data";

export function Footer() {
  const socials = [...WORK_LINKS, ...SOCIAL_LINKS, ...COMMUNITY_LINKS].filter((l) => !l.href.startsWith("mailto:"));
  return (
    <footer className="footer">
      <span>© {new Date().getFullYear()} {NAME}</span>
      <nav aria-label="Social">
        <ContactButton>Contact</ContactButton>
        {socials.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noreferrer">{s.label}</a>
        ))}
      </nav>
      <a href="#main" className="footer-top">Back to top</a>
    </footer>
  );
}

export function PageHeader({
  title,
  intro,
  back,
}: {
  title: React.ReactNode;
  intro?: React.ReactNode;
  back?: { href: string; label: string };
}) {
  return (
    <header className="stack-v page-header">
      {back && (
        <Link href={back.href} className="back">
          <NavIcons.arrowLeft />
          {back.label}
        </Link>
      )}
      <h1 className="page-title">{title}</h1>
      {intro && <p className="lead">{intro}</p>}
    </header>
  );
}

export function Page({ children }: { children: React.ReactNode }) {
  return (
    <div className="column">
      {children}
      <Footer />
    </div>
  );
}
