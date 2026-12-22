import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/ui/JsonLd";
import { ContactButton } from "@/components/ui/ContactButton";
import { projects, getProject } from "@/lib/projects";
import { breadcrumbs, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() { return projects.map(project => ({ slug: project.slug })); }
export function generateMetadata({ params }) {
  const project = getProject(params.slug);
  if (!project) notFound();
  return pageMetadata({ title: `${project.name} Website | Le Fond Studio`, description: `${project.summary} ${project.concept ? "Explore this independent website concept." : "Explore the website design project."}`, path: `/work/${project.slug}`, image: { url: project.image, width: project.imageWidth || 1265, height: project.imageHeight || 712, alt: project.imageAlt } });
}
export default function ProjectPage({ params }) {
  const project = getProject(params.slug);
  if (!project) notFound();
  return <>
    <JsonLd data={breadcrumbs([{ name: "Projects", path: "/work" }, { name: project.name, path: `/work/${project.slug}` }])} />
    <JsonLd data={{ "@context": "https://schema.org", "@type": "CreativeWork", name: `${project.name} website project`, description: project.intro, url: `${site.url}/work/${project.slug}`, image: `${site.url}${project.image}`, creator: { "@id": `${site.url}/#organisation` }, about: { "@type": "Organization", name: project.name } }} />
    <section className="inner-hero project-hero"><div className="wrap"><nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/work">Projects</Link><span aria-hidden="true">/</span><span aria-current="page">{project.name}</span></nav><h1>{project.name}</h1><p className="lede">{project.intro}</p><p>{project.role}</p><a className="button" href={project.url} target="_blank" rel="noopener noreferrer">{project.concept ? "View the concept preview" : "Visit the website"}</a></div></section>
    <section className="sf-section"><div className="sf-container"><h2>{project.concept ? "The redesign concept." : "The website design."}</h2><figure className="project-full-preview"><Image src={project.image} alt={project.imageAlt} width={project.imageWidth || 1265} height={project.imageHeight || 712} sizes="(max-width: 700px) 95vw, 1220px" priority /><figcaption>{project.concept ? "Independent concept preview. Demonstration imagery and information are not verified practice materials." : "Website preview from the project portfolio."}</figcaption></figure></div></section>
    {project.beforeImage && <section className="sf-section"><div className="sf-container"><h2>Before the redesign.</h2><figure className="project-full-preview"><Image src={project.beforeImage} alt={`${project.name}: original website before the independent redesign concept`} width={674} height={410} sizes="(max-width: 700px) 95vw, 1220px" /><figcaption>Original website, shown from the archived screenshot in the project carousel.</figcaption></figure></div></section>}
    <section className="sf-section"><div className="sf-container"><h2>The website approach.</h2><div className="service-detail-grid">{project.sections.map(([title, body]) => <article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div></div></section>
    <section className="sf-section service-inclusions"><div className="sf-container editorial-split"><div><h2>What the project includes.</h2><p>{project.outcome}</p></div><ul className="service-checklist">{project.details.map(item => <li key={item}>{item}</li>)}</ul></div></section>
    <section className="sf-section"><div className="sf-container"><div className="sf-callout"><h2>Make your services and work easier to find.</h2><div className="actions"><ContactButton channel="audit" /><Link className="button secondary" href={project.servicePath || "/contractor-website-design"}>{project.serviceLabel || "Construction website design"}</Link></div></div></div></section>
  </>;
}
