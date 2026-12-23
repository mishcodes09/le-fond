import Link from "next/link";
import { JsonLd } from "@/components/ui/JsonLd";
import { ContactButton } from "@/components/ui/ContactButton";
import { breadcrumbs, pageMetadata } from "@/lib/seo";
import { budgetOptions } from "@/lib/enquiries";
import { founderId, site } from "@/lib/site";

const path = "/guides/how-much-does-a-website-redesign-cost";
export const metadata = pageMetadata({ title: "How Much Does a Website Redesign Cost? | Le Fond Studio", description: "Understand website redesign costs and budget ranges in ZAR, USD and GBP. Learn what affects a quote and how to plan your pages, content and features.", path });
export default function RedesignCostGuide() {
  return <>
    <JsonLd data={breadcrumbs([{ name: "Website guides", path: "/guides" }, { name: "Website redesign cost", path }])} />
    <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: "How much does a website redesign cost?", description: metadata.description, mainEntityOfPage: `${site.url}${path}`, author: { "@type": "Person", "@id": founderId, name: "Mihle Mncunzwa", url: `${site.url}/about` }, publisher: { "@id": `${site.url}/#organisation` }, image: `${site.url}${site.image.url}` }} />
    <section className="inner-hero"><div className="wrap"><nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/guides">Website guides</Link><span aria-hidden="true">/</span><span aria-current="page">Website redesign cost</span></nav><h1>How much does a website redesign cost?</h1><p className="lede">Start with what needs to change. Your pages, content and features shape the work and the quote.</p></div></section>
    <section className="sf-section"><article className="sf-container article-body">
      <p>A website redesign can mean refreshing a few pages or rebuilding the whole site. Those jobs need different amounts of work. A useful budget starts with the problem you want to solve.</p>
      <p>Perhaps patients cannot find your treatment information. Perhaps customers struggle to request a quote on their phones. Write down those problems before choosing new colours or adding features. That gives your designer a clearer brief.</p>
      <h2>1. What affects the price?</h2>
      <h3>Pages</h3><p>A five-page site usually needs less work than a site with twenty distinct services. Count the pages that need new layouts, writing or development. Repeated page types may share a layout, but each still needs useful information and checks.</p>
      <h3>Content</h3><p>Clear writing takes time. Your quote should say who supplies the words, photos, project examples and team details. Existing content can be reused when it is accurate and helpful. Outdated information needs review before it moves to the new site.</p>
      <h3>Features</h3><p>A simple contact form differs from a booking system or member area. List the tasks visitors need to complete. Decide which features support those tasks and which can wait. Each extra feature adds design, development and testing work.</p>
      <h3>Platform</h3><p>Your current platform may support the changes you need. It may also have limits that make a rebuild more practical. Ask what can stay, what must move and how you will update the site afterwards. Include content migration and redirects in that discussion.</p>
      <p>Before replacing pages, list their current addresses. Agree which pages stay and where changed addresses should lead. This helps visitors follow old links after launch. Include migration planning in the scope before work begins.</p>
      <h3>Integrations</h3><p>Booking tools, payment services and business systems can need extra setup. Confirm what each connection must do. Check software fees, access requirements and who maintains the connection after launch. A link to an existing tool may be enough for a simpler project.</p>
      <h2>2. Choose a useful budget range.</h2>
      <p>These are the planning bands in our quote form. Choose the one you are comfortable discussing. We use it to suggest a suitable scope. Your written quote confirms the actual price, payment currency and agreed work.</p>
      {[["ZAR", "South African rand"], ["USD", "US dollars"], ["GBP", "British pounds"]].map(([currency, label]) => <div key={currency}><h3>{label} ({currency})</h3><p>{budgetOptions[currency].slice(0, -1).join(" / ")}</p></div>)}
      <p>These bands are not live currency conversions. A larger budget can allow for more pages, content or connected tools. A smaller budget may suit focused improvements. If you are unsure, choose “I need help with my budget” and describe the problem.</p>
      <h2>3. What should a quote include?</h2>
      <p>Look for a clear list of pages, layouts and features. Check whether writing, image preparation and content entry are included. Ask how many review rounds are allowed and who signs off the work.</p>
      <p>The quote should explain the timeline, payment stages and what you need to supply. It should also cover mobile checks, form testing, redirects, launch support and handover. Ask which of these apply to your project.</p>
      <p>Hosting, domains and paid software may be ongoing costs. Check whether these are included or listed separately. Agree who owns the accounts and who pays renewals. Any maintenance arrangement should explain its tasks and fees.</p>
      <h2>4. How can you keep the cost down?</h2>
      <p>Start with your most important pages. A focused service page and a working enquiry route may solve the immediate problem. You can agree a later phase for less urgent changes.</p>
      <p>Prepare approved content before the build starts. Gather your logo, business details, service information and usable photos in one place. For a practice, ask the clinical team to check treatment information early.</p>
      <p>Keep feedback organised. Choose one person to collect comments and approve decisions. Share a single list of changes instead of several conflicting messages. Clear approvals help avoid repeated work.</p>
      <p>Reuse useful parts of the existing site. Keep working tools when they meet your needs. Ask your designer to explain the cost of optional features separately. This makes it easier to choose what matters now.</p>
      <p>Share examples of pages you find useful and explain why. A clear reference can help your designer understand the layout or task you mean. Agree the direction before detailed design begins.</p>
      <h2>5. Start with a clear scope.</h2>
      <p>Compare quotes by the work included, the handover and the ongoing costs. A price alone cannot tell you whether two proposals cover the same project.</p>
      <p>Read our <Link href="/pricing">website pricing guide</Link> for more on project scope. You can also <Link href="/audit">request a free website audit</Link> to find out what needs attention. We review your current site before suggesting the next step.</p>
      <div className="actions"><ContactButton channel="audit" /><ContactButton channel="quote" secondary /></div>
    </article></section>
  </>;
}
