import type { Metadata } from "next";
import { Page, PageHeader } from "@/components/page";
import { STACK } from "@/lib/data";
import "@/app/styles/pages.css";

export const metadata: Metadata = { title: "Stack", description: "The tools Jervin Andoy uses for design, frontend, iOS, backend, data and video: React, Next.js, TypeScript, Swift, Node.js, Supabase, After Effects and more." };

export default function StackPage() {
  return (
    <Page>
      <PageHeader back={{ href: "/", label: "Home" }} title="Stack" intro="What I use, grouped by the kind of work." />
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
