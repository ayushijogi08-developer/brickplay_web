import projectsRaw from "@/data/projects.json";
import siteRaw from "@/data/site.json";
import type { Project, ProjectStatus, SiteConfig } from "@/types/project";

export const projectsData = projectsRaw as Project[];
export const siteConfig = siteRaw as SiteConfig;

export function getAllProjects(): Project[] {
  return projectsData;
}

export function getProjectsByStatus(status: ProjectStatus | "all"): Project[] {
  if (status === "all") return projectsData;
  return projectsData.filter((project) => project.status === status);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projectsData.find((project) => project.slug === slug);
}

export function getOtherProjects(currentSlug: string, limit = 3): Project[] {
  const others = projectsData.filter((p) => p.slug !== currentSlug);
  const nonPlaceholders = others.filter((p) => !p.isPlaceholder);
  const placeholders = others.filter((p) => p.isPlaceholder);
  return [...nonPlaceholders, ...placeholders].slice(0, limit);
}

export function getProjectOptions(): { slug: string; name: string; status: ProjectStatus }[] {
  return projectsData.map((p) => ({
    slug: p.slug,
    name: p.name,
    status: p.status,
  }));
}

export function getStatusLabel(status: ProjectStatus): string {
  switch (status) {
    case "upcoming":
      return "Upcoming";
    case "ongoing":
      return "Ongoing";
    case "completed":
      return "Completed";
  }
}

export function getProgressBadgeLabel(project: Pick<Project, "status" | "progressPercent" | "possessionDate" | "timeline">): string {
  const pct = project.timeline?.progressPercent ?? project.progressPercent;
  if (project.status === "completed") {
    return "100% Complete";
  }
  if (typeof pct === "number" && pct > 0) {
    return `${pct}% Complete`;
  }
  const possession = (project.timeline?.possessionDate ?? project.possessionDate ?? "").toLowerCase();
  return possession.includes("planned") ? "Planned" : "Launching soon";
}

export function getStatusBadgeClasses(status: ProjectStatus): {
  badge: string;
  dot: string;
} {
  switch (status) {
    case "upcoming":
      return {
        badge: "bg-[#DFB791] text-[#1F1C1B] border-[#DFB791]",
        dot: "bg-[#9B613B]",
      };
    case "ongoing":
      return {
        badge: "bg-[#A6623A] text-[#F6EFE6] border-[#B98760]/70",
        dot: "bg-[#DFB791]",
      };
    case "completed":
      return {
        badge: "bg-[#424041] text-[#F6EFE6] border-[#B98760]/45",
        dot: "bg-[#B98760]",
      };
  }
}

export function getProjectCategoryType(project: Project): string {
  return project.categoryType || project.type;
}

export function getProjectLocality(project: Project): string {
  return project.locality || project.location;
}

export function getCarpetAreasSummary(project: Project): string {
  if (!project.units || project.units.length === 0) return "On Request";
  const areas = project.units
    .map((u) => {
      const shortLabel = u.label.replace(/\s*Residence$/i, "").trim();
      return `${shortLabel}: ${u.carpetAreaSqFt}`;
    })
    .filter(Boolean);
  return areas.join(" • ");
}
