import Link from "next/link";
import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, Bot, BrainCircuit, BriefcaseBusiness, Code2, Globe2, Layers3, Mail, Phone, ShoppingBag, Smartphone, Sparkles } from "lucide-react";
import { Marquee, ShimmerButton, WhatsAppIcon } from "@/components/magic-ui";
import { MagneticLink, Reveal } from "@/components/motion";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/lib/projects";
import { siteConfig } from "@/lib/site";

const skills = [
  "React",
  "Next.js",
  "Python",
  "JavaScript",
  "TypeScript",
  "SQL",
  "HTML5",
  "CSS3",
  "REST APIs",
  "JSON",
  "XML",
  "jQuery",
  "React.js",
  "React Native",
  "Ant Design",
  "Material UI",
  "Tailwind CSS",
  "Django",
  "Django REST Framework",
  "FastAPI",
  "Flask",
  "PostgreSQL",
  "MySQL",
  "SQLite",
  "AWS (EC2, S3, Cognito, SES, KMS)",
  "Docker",
  "GitLab CI/CD",
  "LLMs",
  "OpenAI",
  "Agentic Workflows",
  "RAG",
  "AI Automation",
];
const services = [
  { icon: Globe2, title: "Website development", text: "Fast, conversion-focused websites that make a strong first impression." },
  { icon: ShoppingBag, title: "E-commerce", text: "Storefronts and shopping journeys designed to turn interest into sales." },
  { icon: BriefcaseBusiness, title: "Business applications", text: "Practical internal tools that make everyday operations simpler." },
  { icon: Code2, title: "Custom applications", text: "Tailored web products built around your exact workflow and goals." },
  { icon: Layers3, title: "SaaS products", text: "Scalable software experiences from product interface to platform foundations." },
  { icon: Sparkles, title: "MVP development", text: "Focused first versions that help you test, learn, and launch faster." },
  { icon: Bot, title: "AI automation", text: "Automations that reduce repetitive work and connect your important systems." },
  { icon: BrainCircuit, title: "AI architecture & workflows", text: "Clear, reliable AI workflows designed for real business use cases." },
  { icon: Smartphone, title: "Mobile apps", text: "Thoughtful mobile experiences for customers, teams, and on-the-go work." },
];

export default function Home() { return <main>
  <header className="nav-shell"><nav className="nav shell"><Link href="/" className="wordmark">John Francis<span>.</span></Link><div className="nav-links"><a href="#about">About</a><a href="#work">Work</a><a href="#services">Services</a><a href={`mailto:${siteConfig.email}`}>Let&apos;s talk <ArrowUpRight size={15} /></a></div></nav></header>
  <section className="hero shell">
    <div className="availability" aria-label="Over 5 years of experience">
      <span className="availability-dot" aria-hidden="true" />
      <span className="availability-primary">5+ years experience</span>
    </div>
    <div className="hero-grid"><div><p className="kicker">Independent full-stack developer</p><h1>Building the <em>digital</em> side of your next big idea.</h1><p className="mobile-identity"><Image src={siteConfig.portraitUrl} alt="" width={42} height={42} className="mobile-avatar" />{siteConfig.name} <span>·</span> {siteConfig.role}</p></div><div className="portrait-wrap"><div className="portrait-placeholder">{siteConfig.portraitUrl ? <Image src={siteConfig.portraitUrl} alt={`${siteConfig.name} portrait`} fill sizes="(max-width: 760px) 0px, 300px" className="portrait-image" /> : <><span>YOUR<br />PORTRAIT</span><Sparkles size={22} /></>}</div><p><strong>{siteConfig.name}</strong> <span>·</span> {siteConfig.role}</p></div></div>
    <div className="hero-bottom"><p>I design and develop polished websites, web apps, mobile experiences, and dependable systems for ambitious businesses and startups.</p><MagneticLink className="circle-link" href="#work"><ArrowDownRight size={28} /><span>Explore work</span></MagneticLink></div>
  </section>
  <section className="skills-section"><div className="shell"><p className="eyebrow">A practical, end-to-end toolkit</p></div><Marquee items={skills} /></section>
  <section className="shell about-section" id="about"><Reveal><div className="about-grid"><div><p className="eyebrow">About me</p><h2>From an idea to a reliable product.</h2></div><div className="about-copy"><p>I’m John Francis JV, a passionate full-stack developer with 5+ years of experience designing and developing modern websites, web applications, mobile apps, and custom digital solutions for businesses and startups.</p><p>With React, Next.js, Python, Django, Django REST Framework, PostgreSQL, MySQL, React Native, and AWS, I take products from frontend design through backend architecture, APIs, databases, and deployment. I also build LLM-powered products with OpenAI, agentic workflows, retrieval-augmented generation (RAG), and AI automation to make business processes smarter and more efficient.</p><div className="about-actions"><a href={`mailto:${siteConfig.email}`}><Mail size={16} /> Email me</a><a href={`tel:${siteConfig.phone}`}><Phone size={16} /> Call {siteConfig.phone.replace("+91", "")}</a><a href={`https://wa.me/${siteConfig.phone.replace("+", "")}`} target="_blank" rel="noreferrer"><WhatsAppIcon size={17} /> WhatsApp</a></div></div></div></Reveal></section>
  <section className="shell work-section" id="work"><Reveal><div className="section-heading"><div><p className="eyebrow">Selected work</p><h2>Built for the work that matters.</h2></div><p>From a first MVP to complex operational software, every experience is designed to be useful, fast, and ready to scale.</p></div></Reveal><div className="work-grid">{projects.map((project, i) => <Reveal key={project.slug} className={i === 0 || i === 3 || i === projects.length - 1 ? "span-two" : ""}><ProjectCard project={project} featured={i === 0 || i === 3 || i === projects.length - 1} /></Reveal>)}</div></section>
  <section className="shell services-section" id="services"><Reveal><div className="section-heading"><div><p className="eyebrow">What I do</p><h2>Digital services for ambitious ideas.</h2></div><p>From a polished public website to the systems that keep a business moving, I can take your product through the full build.</p></div></Reveal><div className="services-grid">{services.map(({ icon: Icon, title, text }, i) => <Reveal key={title}><article className={`service-card service-${i % 3}`}><span className="service-icon"><Icon size={22} /></span><h3>{title}</h3><p>{text}</p><span className="service-no">{String(i + 1).padStart(2, "0")}</span></article></Reveal>)}</div></section>
  <section className="shell process-section"><div className="process-card"><BriefcaseBusiness size={24} /><div><p className="eyebrow">A clear process</p><h2>Listen. Shape. Build. Refine.</h2></div><p>I work closely with clients to understand the problem, turn it into a practical plan, and deliver a product that is easy to maintain long after launch.</p></div></section>
  <section className="shell contact-section"><div className="contact-card"><span className="contact-orb" /><p className="eyebrow">Have a project in mind?</p><h2>Let&apos;s make something <em>useful</em>.</h2><div className="contact-actions"><MagneticLink href={`mailto:${siteConfig.email}`} className="email-link"><ShimmerButton><Mail size={18} /> {siteConfig.email} <ArrowUpRight size={17} /></ShimmerButton></MagneticLink><a className="contact-phone" href={`tel:${siteConfig.phone}`}><Phone size={17} /> Call me</a><a className="contact-phone" href={`https://wa.me/${siteConfig.phone.replace("+", "")}`} target="_blank" rel="noreferrer"><WhatsAppIcon size={17} /> WhatsApp</a></div></div></section>
  <footer className="shell footer"><span>© {new Date().getFullYear()} {siteConfig.name}</span><span>Designed &amp; built with intention.</span></footer>
</main>; }
