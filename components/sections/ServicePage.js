import Link from "next/link";
import { ContactButton } from "@/components/ui/ContactButton";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbs, faqSchema } from "@/lib/seo";
import { getService } from "@/lib/service-pages";
import { getProject } from "@/lib/projects";
import { site } from "@/lib/site";

export function ServicePage({ page }) {
  const examples = (page.projects || [page.project]).map(getProject).filter(Boolean);
  const mainAction = page.clinic ? "clinicCheck" : "audit";
  // Only list the places named in the page's visible audience line.
  const areaServed = [["South Africa", "South Africa"], ["UK", "United Kingdom"], ["US ", "United States"], ["EU", "European Union"]].filter(([text]) => page.audience.replace("Eastern Cape, South Africa.", "").includes(text)).map(([, name]) => name);
  return <>
    <JsonLd data={breadcrumbs([{ name: page.label, path: `/${page.slug}` }])} />
    <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", "@id": `${site.url}/${page.slug}#service`, name: page.label, description: page.intro, url: `${site.url}/${page.slug}`, provider: { "@id": `${site.url}/#organisation` }, ...(areaServed.length > 0 && { areaServed }) }} />
    <JsonLd data={faqSchema(page.faqs)} />
    <section className="inner-hero service-hero"><div className="wrap">
      <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">{page.label}</span></nav>
      <h1>{page.heading}</h1><p className="lede">{page.intro}</p><p className="service-audience">{page.audience}</p>
      <div className="actions"><ContactButton channel={mainAction} /><a className="button secondary" href="#quote">Get a Quote</a></div>
    </div></section>
    <section className="sf-section"><div className="sf-container">
      <div className="sf-heading"><h2>{page.sectionTitle}</h2></div>
      <div className="service-detail-grid">{page.sections.map(([title, copy]) => <article key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div>
    </div></section>
    <section className="sf-section service-inclusions"><div className="sf-container editorial-split">
      <div><h2>What we can help with.</h2><p>{page.note}</p></div><ul className="service-checklist">{page.checklist.map(item => <li key={item}>{item}</li>)}</ul>
    </div></section>
    {examples.length > 0 && <section className="sf-section"><div className="sf-container service-proof"><h2>See the approach in practice.</h2>{page.projectsNote && <p>{page.projectsNote}</p>}<div className={examples.length > 1 ? "editorial-split" : undefined}>{examples.map(project => <article key={project.slug}><h3>{project.name}</h3><p>{project.summary}</p><Link className="text-link" href={`/work/${project.slug}`}>{project.concept ? `Explore ${project.name}` : "View the construction website project"}</Link></article>)}</div></div></section>}
    <section className="sf-section"><div className="sf-container editorial-split"><h2>Questions about {page.label.toLowerCase()}.</h2><div className="faq">{page.faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></div></section>
    <section className="sf-container sf-last"><div className="sf-callout"><h2>Find out what your website could do better.</h2><p>{page.clinic ? "Ten questions, about 15 minutes. See your website the way a new patient does." : "Get clear feedback on your pages, mobile experience and enquiry routes."}</p><div className="actions"><ContactButton channel={mainAction} /><a className="button secondary" href="#quote">Get a Quote</a></div></div></section>
    <section className="sf-section" id="quote"><div className="sf-container quote-layout"><div className="quote-context"><h2>Tell us about your website.</h2><p>Share what needs to change. We’ll reply within 24 hours and agree the work before quoting.</p><Link className="text-link" href="/pricing">What affects the price?</Link></div><EnquiryForm /></div></section>
    <section className="sf-section"><div className="sf-container"><h2>Related website&nbsp;services.</h2><div className="related-links">{page.related.map(slug => { const related = getService(slug); return <Link key={slug} href={`/${slug}`}>{related.label}</Link>; })}{page.clinic && <Link href="/guides/hpcsa-website-wording">HPCSA website wording guide</Link>}<Link href="/guides/why-your-website-is-not-getting-enquiries">Why is my website not getting enquiries?</Link></div></div></section>
  </>;
}
