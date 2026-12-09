import { getAllProjects, siteConfig } from "@/lib/projects";
import { SiteFooterClient } from "@/components/layout/SiteFooterClient";

export function SiteFooter() {
  const projects = getAllProjects();
  return <SiteFooterClient projects={projects} config={siteConfig} />;
}
