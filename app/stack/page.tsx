import type { Metadata } from "next";
import { Page, PageHeader } from "@/components/page";
import { STACK } from "@/lib/data";
import "@/app/styles/pages.css";

export const metadata: Metadata = { title: "Stack" };

export default function StackPage() {
  return (
    <Page>
      <PageHeader back={{ href: "/", label: "Home" }} title="Stack" intro="What I design, build and edit with, grouped by the part of the job it serves." />
      <div>
        {STACK.map((g) => (
          <section key={g.category} className="sk" aria-labelledby={`sk-${g.category}`}>
            <h2 id={`sk-${g.category}`} className="section-title">{g.category}</h2>
            <ul>{g.items.map((item) => <li key={item} className="pill pill-lg">{item}</li>)}</ul>
          </section>
        ))}
      </div>
    </Page>
  );
}
