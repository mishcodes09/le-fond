import Link from "next/link";
import { ProjectCards } from "./ProjectCards";
import { JsonLd } from "@/components/ui/JsonLd";
import { faqSchema } from "@/lib/seo";
import { Icon } from "@/components/ui/Icon";
import { ContactButton } from "@/components/ui/ContactButton";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { ServiceStack } from "./ServiceStack";

const services = [
  {
    name: "Attract", title: "Help customers find you.",
    description: "Make your business easy to find and understand.",
    items: ["Clear website structure", "Landing pages", "Search-friendly setup", "Clear service pages"],
  },
  {
    name: "Convert", title: "Help visitors get in touch.",
    description: "Show people what you offer and how to contact you.",
    items: ["Clear page layouts", "Simple enquiry forms", "Clear next steps", "Helpful service information"],
  },
  {
    name: "Improve", title: "Make your website easier to use.",
    description: "Fix confusing menus, unclear pages and awkward mobile layouts.",
    items: ["Website reviews", "Easy mobile browsing", "Accessible website design", "Clear menus"],
  },
];
const faqs = [
  ["What does Le Fond Studio do?", "We build new websites and improve existing ones. We make pages easier to use and help customers get in touch."],
  ["Do I need a new website?", "Not always. We review your current site first. Some problems need small changes; others need a redesign."],
  ["Can you help us get more enquiries?", "We make your services clear and help visitors contact you. Enquiries also depend on how many people visit and what you offer."],
  ["How long does a project take?", "A focused landing page can take around 10 business days. Larger projects depend on the work and content needed. We agree the timeline upfront."],
  ["How do we get started?", "Request a free website audit. We’ll review your site and explain what could improve. For a new website, request a quote."],
];
const process = [
  ["Discover", "Tell us about your business and what you need."],
  ["Review", "We check your site and find what needs work."],
  ["Design & build", "We build your new site or improve your current one."],
  ["Improve", "We review the site and make agreed improvements."],
];

function List({ items }) {
  return <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>;
}
function Section({ id, title, children }) {
  return <section className="sf-section" id={id}><div className="sf-container"><div className="sf-heading"><h2>{title}</h2></div>{children}</div></section>;
}
function Actions({ audit = false }) {
  return <div className="actions"><ContactButton channel={audit ? "audit" : "quote"} label={audit ? "Get a Free Website Audit" : undefined} /><ContactButton channel={audit ? "quote" : "booking"} label={audit ? "Get a Quote" : "Book a Discovery Call"} secondary /></div>;
}

export function StudioHome() {
  return (
    <div className="sf-home">
      <JsonLd data={faqSchema(faqs)} />
      <section className="sf-hero sf-wide sf-hero-text-only" id="hero">
        <div className="sf-hero-copy">
          <h1>Web design for medical<br /> practices and <em>trades.</em></h1>
          <p className="hero-support">Make it easier for customers to choose you.</p>
          <div className="hero-primary-actions"><Actions audit /></div>
          <div className="hero-intro">
            <p>Web design for medical practices and trades, including dentists, orthodontists and contractors. We build new sites and redesign existing ones. Based in East London, working across South Africa and internationally.</p>
            <div className="hero-actions">
              <a className="sf-small-link" href="#how-it-works">See How We Work <Icon name="arrowUpRight" /></a>
            </div>
          </div>
        </div>
      </section>

      <Section id="projects" title="See what we build.">
        <ProjectCards />
        <div className="section-link"><Link className="text-link" href="/work">Explore our website projects <Icon name="arrowUpRight" /></Link></div>
      </Section>

      <Section id="services" title="A clear website. An easier next step.">
        <ServiceStack services={services} />
        <div className="related-links"><Link href="/website-redesign">Website redesign services</Link><Link href="/pricing">What affects website redesign cost?</Link></div>
      </Section>



      <Section id="problem" title="Is your website making things harder?">
        <p className="pricing-intro">People leave when they can’t find what they need.</p>
        <div className="sf-comparison">
          <div><h3>What gets in the way.</h3><List items={["Unclear services", "Hard-to-find information", "No simple way to enquire"]} /></div>
          <div><h3>Make it easy to choose you.</h3><List items={["Clear service information", "Helpful answers", "Easy ways to get in touch"]} /></div>
        </div>
      </Section>

      <div className="sf-container"><div className="sf-callout">
        <h2>Make your website work better.</h2>
        <p>Start with a free review of your current website.</p>
        <Actions audit />
      </div></div>


      <Section id="how-it-works" title="How we work.">
        <div className="sf-process">{process.map(([title, description]) => <article key={title}><h3>{title}</h3><p>{description}</p></article>)}</div>
      </Section>

      <Section id="quote" title="Tell us what you need.">
        <div className="quote-layout quote-layout-form-only">
          <EnquiryForm />
        </div>
      </Section>

      <Section id="industries" title="Websites for businesses like yours.">
        <div className="sf-industry-pills">{[["Medical practices", "/medical-practice-website-design"], ["Dental practices", "/dental-website-design"], ["Orthodontists", "/orthodontist-website-design"], ["Trades", "/website-design-for-tradesmen"], ["Construction & contractors", "/contractor-website-design"]].map(([name, href]) => <Link key={name} href={href}>{name}<Icon name="arrowUpRight" /></Link>)}</div>
      </Section>

      <Section id="faq" title="Good questions. Clear answers.">
        <div className="faq">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
      </Section>

      <Section id="guides" title="Not sure where to start?">
        <article className="guide-card"><h3><Link href="/guides/why-your-website-is-not-getting-enquiries">Why is my website not getting enquiries?</Link></h3><p>Check what brings people to your site and what stops them getting in touch.</p><Link className="text-link" href="/guides/why-your-website-is-not-getting-enquiries">Read the website guide</Link></article>
      </Section>

      <section id="contact" className="sf-container sf-last"><div className="sf-callout">
        <h2>Ready to improve your website?</h2>
        <Actions audit />
      </div></section>
    </div>
  );
}
