import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbs, faqSchema, pageMetadata } from "@/lib/seo";

const faqs = [
  ["What does the free website audit cover?", "We review how clearly your site explains your services, works on mobile and guides people to contact you. We also look at basic page titles and structure."],
  ["Do I need to give you a password?", "No. The free review uses the public website address you provide. Please do not send passwords or private customer information."],
  ["Does the audit include website changes?", "No. We send feedback about what could improve. Any design or development work is quoted separately, and there is no obligation to go ahead."],
];
export const metadata = pageMetadata({ title: "Free Website Audit | Clear Feedback from Le Fond Studio", description: "Get a free website audit for your practice or trade business. We review clarity, mobile browsing, enquiry routes and basic search foundations, then email you.", path: "/audit" });
export default function AuditPage() {
  return <>
    <JsonLd data={breadcrumbs([{ name: "Free website audit", path: "/audit" }])} /><JsonLd data={faqSchema(faqs)} />
    <section className="inner-hero contact-hero"><div className="wrap"><h1>A free website audit. Clear next steps.</h1><p className="lede">Find out what could work better on your website. We’ll email you within 24 hours about your request.</p></div></section>
    <section className="sf-section" id="audit"><div className="sf-container audit-form-container"><h2 className="sr-only">Request your free website audit</h2><EnquiryForm kind="audit" /></div></section>
    <section className="sf-section"><div className="sf-container"><h2>What we check.</h2><div className="service-detail-grid">
      <article><h3>Clarity and trust</h3><p>Can visitors understand your services, who you help and why they should contact you?</p></article>
      <article><h3>Mobile and navigation</h3><p>Can people read the page, use the menu and find information on a phone?</p></article>
      <article><h3>Enquiries and search basics</h3><p>Are contact options clear? Do your page titles and structure explain the content?</p></article>
    </div></div></section>

    <section className="sf-section"><div className="sf-container editorial-split"><div><h2>What the feedback looks like.</h2><p>A short explanation of the issue, why it matters and what you could change.</p><p className="quote-note">Illustrative example only. This is not a finding about a particular business.</p></div><article className="audit-example"><h3>An unclear contact route.</h3><dl><dt>The issue</dt><dd>A service page explains the work but gives no way to request it.</dd><dt>Why it matters</dt><dd>Visitors have to search for the contact page before they can enquire.</dd><dt>A useful change</dt><dd>Add a clear quote button beside the service details and explain what happens next.</dd></dl></article></div></section>
    <section className="sf-section"><div className="sf-container editorial-split"><h2>Before you request an audit.</h2><div className="faq">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></div></section>
  </>;
}
