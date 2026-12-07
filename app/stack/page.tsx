import type { Metadata } from "next";
import { Page, PageHeader } from "@/components/page";
import { STACK } from "@/lib/data";

export const metadata: Metadata = { title: "Stack" };

export default function StackPage() {
  return (
    <Page>
      <PageHeader back={{ href: "/", label: "Home" }} title="Stack" intro="The tools I reach for to design, build and edit." />
      <div className="stack-grid">
        {STACK.map((g) => (
          <section key={g.category} className="stack-v gap-16">
            <h2 className="label">{g.category}</h2>
            <div className="stack-v stack-list">
              {g.items.map((item) => (
                <div key={item} className="row">
                  <span className="row-title">{item}</span>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </Page>
  );
}
