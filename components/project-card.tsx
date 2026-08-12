import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";

export function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  return <Link className={`project-card ${featured ? "project-card-featured" : ""}`} href={`/projects/${project.slug}`}>
    <div className="project-visual"><Image src={project.cover.src} alt={project.cover.alt} fill sizes="(max-width: 800px) 100vw, 50vw" className="project-cover" priority={featured} /><span className="project-overlay">View project <ArrowUpRight size={16} /></span></div>
    <div className="project-card-copy"><p>{project.category}</p><div><h3>{project.title}</h3><span>{project.eyebrow}</span></div></div>
  </Link>;
}
