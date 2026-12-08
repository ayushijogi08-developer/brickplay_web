import type { MetadataRoute } from "next";
import { getAllProjects } from "@/lib/projects";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://bricksplaydevelopers.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/projects",
    "/updates",
    "/gallery",
    "/contact",
    "/disclosures",
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : route === "/projects" ? 0.9 : 0.8,
  }));

  const projectRoutes = getAllProjects().map((project) => ({
    url: `${BASE_URL}/projects/${project.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  return [...staticRoutes, ...projectRoutes];
}
