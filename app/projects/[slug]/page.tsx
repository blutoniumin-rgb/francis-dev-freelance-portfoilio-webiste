import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check, Mail } from "lucide-react";
import { notFound } from "next/navigation";
import { BorderBeam, ShimmerButton } from "@/components/magic-ui";
import { MagneticLink, Reveal } from "@/components/motion";
import { projectBySlug, projects } from "@/lib/projects";
import { siteConfig } from "@/lib/site";

export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const project = projectBySlug(slug); if (!project) notFound();
  return <main><header className="nav-shell"><nav className="nav shell"><Link href="/" className="wordmark">{siteConfig.name}<span>.</span></Link><MagneticLink href="/#work" className="back-link"><ArrowLeft size={16} /> All work</MagneticLink></nav></header>
    <section className="project-hero shell"><Reveal><p className="eyebrow">{project.eyebrow} <span>—</span> {project.category}</p><h1>{project.title}</h1><p className="project-summary">{project.summary}</p></Reveal><Reveal><div className="project-hero-image"><Image src={project.cover.src} alt={project.cover.alt} fill priority sizes="100vw" className="project-cover" /><BorderBeam /></div></Reveal></section>
    <section className="shell project-details"><Reveal><div><p className="eyebrow">The brief</p><h2>Purposefully designed for the people using it.</h2></div></Reveal><Reveal><div className="detail-copy"><div className="detail-item"><h3>Project overview</h3><p>{project.overview}</p></div><div className="detail-item"><h3>Use case</h3><p>{project.useCase}</p></div><div className="detail-item"><h3>How it works</h3><p>{project.workflow}</p></div><p className="editable-note">{project.role}</p></div></Reveal></section>
    <section className="shell project-meta"><Reveal><div><p className="eyebrow">Capabilities</p><ul>{project.capabilities.map(capability => <li key={capability}><Check size={16} />{capability}</li>)}</ul></div></Reveal><Reveal><div><p className="eyebrow">Technology</p><div className="tag-list">{project.technologies.map(technology => <span key={technology}>{technology}</span>)}</div></div></Reveal></section>
    <section className="shell gallery-section"><Reveal><div className="gallery-heading"><p className="eyebrow">Product gallery</p><p>{project.gallery.length} interface views</p></div></Reveal><div className="gallery-grid">{project.gallery.map((item, index) => <Reveal key={item.src} className={item.orientation === "mobile" ? "gallery-mobile" : index === 0 ? "gallery-wide" : ""}><figure className="gallery-item"><Image src={item.src} alt={item.alt} width={2880} height={1800} sizes="(max-width: 760px) 100vw, 70vw" /><figcaption>{String(index + 1).padStart(2, "0")} / {item.alt}</figcaption></figure></Reveal>)}</div></section>
    <section className="shell next-section"><div><p className="eyebrow">Start a conversation</p><h2>Got a problem worth solving?</h2></div><MagneticLink href={`mailto:${siteConfig.email}`} className="email-link"><ShimmerButton><Mail size={18} /> {siteConfig.email} <ArrowUpRight size={17} /></ShimmerButton></MagneticLink></section>
    <footer className="shell footer"><Link href="/">© {siteConfig.name}</Link><Link href="/#work">View all projects</Link></footer>
  </main>;
}
