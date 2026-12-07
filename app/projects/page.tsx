import type { Metadata } from "next";
import { Page, PageHeader } from "@/components/page";
import { ProjectList } from "@/components/project-list";
import { PROJECTS } from "@/lib/data";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <Page>
      <PageHeader
        back={{ href: "/", label: "Home" }}
        title="Projects"
        intro="Web systems and interface work."
      />
      <section className="stack-v gap-56">
        <ProjectList title="All projects" projects={PROJECTS} collapsible={false} />
      </section>
    </Page>
  );
}
