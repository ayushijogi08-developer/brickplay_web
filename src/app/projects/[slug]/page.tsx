import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetailTemplate } from "@/components/projects/ProjectDetailTemplate";
import { ResidenceJsonLd } from "@/components/seo/JsonLd";
import { getAllProjects, getProjectBySlug } from "@/lib/projects";

export function generateStaticParams() {
  return getAllProjects().map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  const ogImage = project.heroImage.src || "/brand/og-default.png";
  return {
    title: `${project.name} — ${project.type}`,
    description: `${project.name} at ${project.location}. ${project.shortHighlight}`,
    keywords: [
      project.name,
      "builders in Akola",
      "2BHK flats in Akola",
      "3BHK flats in Akola",
      "flats on Gorakshan Road Akola",
    ],
    openGraph: {
      title: `${project.name} | Bricksplay Developers`,
      description: project.shortHighlight,
      images: [ogImage],
    },
  };
}

async function ProjectDetailAsync({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <ResidenceJsonLd project={project} />
      <ProjectDetailTemplate project={project} />
    </>
  );
}

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div
          aria-hidden="true"
          className="min-h-screen bg-[#1F1C1B]"
        />
      }
    >
      <ProjectDetailAsync params={params} />
    </Suspense>
  );
}
