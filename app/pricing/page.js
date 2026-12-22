import Link from "next/link";
import { ContactButton } from "@/components/ui/ContactButton";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbs, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Website Redesign Cost & Quotes | Le Fond Studio", description: "What affects website redesign cost? Learn how pages, content, features and your existing platform shape a quote. Request pricing in ZAR, USD, GBP or EUR.", path: "/pricing" });
export default function PricingPage() {
  return <><JsonLd data={breadcrumbs([{ name: "Website pricing", path: "/pricing" }])} />
    <section className="inner-hero"><div className="wrap"><h1>What does a website redesign cost?</h1><p className="lede">The price depends on what needs to change. We review your website and send a written quote for the work you need.</p><div className="actions"><ContactButton channel="quote" /><ContactButton channel="audit" secondary /></div></div></section>
    <section className="sf-section"><div className="sf-container"><h2>What affects the price.</h2><div className="service-detail-grid">
      <article><h3>Pages and content</h3><p>A focused landing page needs less work than a site with several treatments, services or locations. We check which pages can stay and which need new content.</p></article>
      <article><h3>Design and your current platform</h3><p>A few layout changes differ from a complete rebuild. We review your current system, mobile experience and any design work needed before recommending an approach.</p></article>
      <article><h3>Forms and connected tools</h3><p>A simple enquiry form differs from a booking service or document workflow. We confirm any third-party tools, software costs and integration work separately.</p></article>
    </div></div></section>
    <section className="sf-section service-inclusions"><div className="sf-container editorial-split"><div><h2>A quote you can understand.</h2><p>There is no automatic price calculator. We agree the work before a project starts.</p></div><ul className="service-checklist"><li>The pages and features included</li><li>What content and approvals we need from you</li><li>The timeline and project cost</li><li>Any hosting, software or other third-party fees</li><li>The agreed launch support and handover</li></ul></div></section>
    <section className="sf-section"><div className="sf-container editorial-split"><div><h2>Working internationally.</h2><p>You can share your budget in ZAR, USD, GBP or EUR. These are budget preferences, not live currency conversions. Your proposal confirms the payment currency and final price.</p></div><div><h2>Not sure what needs changing?</h2><p>Start with a free website audit. We review the experience and highlight practical improvements. Website changes are quoted separately.</p><Link className="text-link" href="/audit">Request a free website audit</Link></div></div></section>
    <section className="sf-section"><div className="sf-container"><article className="guide-card"><h2>Plan your redesign budget.</h2><p>Read about budget ranges, project scope and ways to keep the work focused.</p><Link className="text-link" href="/guides/how-much-does-a-website-redesign-cost">How much does a website redesign cost?</Link></article></div></section>
    <section className="sf-section"><div className="sf-container"><div className="sf-callout"><h2>Let’s scope your website.</h2><div className="actions"><ContactButton channel="quote" /><Link className="button secondary" href="/website-redesign">Explore website redesign</Link></div></div></div></section>
  </>;
}
