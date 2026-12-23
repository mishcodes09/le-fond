import Link from "next/link";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbs, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Website Design & Redesign Guides | Le Fond Studio", description: "Practical advice for making your business website clearer and easier to use. Start with why a website gets visitors but few enquiries.", path: "/guides" });
export default function GuidesPage() {
  return <><JsonLd data={breadcrumbs([{ name: "Website guides", path: "/guides" }])} />
    <section className="inner-hero"><div className="wrap"><h1>Make sense of your website.</h1><p className="lede">Practical guides for business owners planning a better website.</p></div></section>
    <section className="sf-section"><div className="sf-container"><article className="guide-card"><h2><Link href="/guides/hpcsa-website-wording">How do I write my clinic website with HPCSA rules in&nbsp;mind?</Link></h2><p>Plain-language notes on claims, reviews, photos, offers and credentials, with links to the official sources.</p><Link className="text-link" href="/guides/hpcsa-website-wording">Read the HPCSA wording guide</Link></article></div></section>
    <section className="sf-section"><div className="sf-container"><article className="guide-card"><h2><Link href="/guides/why-your-website-is-not-getting-enquiries">Why is my website not getting enquiries?</Link></h2><p>Check your traffic, service information and contact route before paying for a redesign.</p><Link className="text-link" href="/guides/why-your-website-is-not-getting-enquiries">Read the guide</Link></article></div></section>
    <section className="sf-section"><div className="sf-container"><article className="guide-card"><h2><Link href="/guides/how-much-does-a-website-redesign-cost">How much does a website redesign cost?</Link></h2><p>Plan your pages, content and features. Understand budget ranges and what to check in a quote.</p><Link className="text-link" href="/guides/how-much-does-a-website-redesign-cost">Read the cost guide</Link></article></div></section>
  </>;
}
