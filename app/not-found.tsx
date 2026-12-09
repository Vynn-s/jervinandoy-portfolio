import Link from "next/link";
import { Page } from "@/components/page";
import { NavIcons } from "@/components/icons";
import { OpenSearch } from "@/components/open-search";

export const metadata = { title: "Page not found" };

const GO = [
  ["Projects", "/projects"],
  ["Video & motion", "/work"],
  ["Stack", "/stack"],
  ["More about me", "/about"],
] as const;

export default function NotFound() {
  return (
    <Page>
      <header className="stack-v gap-24 not-found">
        <h1 className="page-title">This page <span className="accent-text">isn&apos;t here</span></h1>
        <p className="lead">The link may be old, or the address mistyped. Head back home, search the site, or jump to one of these.</p>
        <div className="not-found-actions">
          <Link href="/" className="btn btn-dark"><NavIcons.arrowLeft />Back home</Link>
          <OpenSearch className="btn btn-light"><NavIcons.search />Search the site</OpenSearch>
        </div>
        <nav aria-label="Pages" className="not-found-links">
          {GO.map(([label, href]) => (
            <Link key={href} href={href} className="underline">{label}</Link>
          ))}
        </nav>
      </header>
    </Page>
  );
}
