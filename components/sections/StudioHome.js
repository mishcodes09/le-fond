import Link from "next/link";
import Image from "next/image";
import { ProjectCards } from "./ProjectCards";
import { JsonLd } from "@/components/ui/JsonLd";
import { faqSchema } from "@/lib/seo";
import { Icon } from "@/components/ui/Icon";
import { FlutedGlass } from "@/components/ui/FlutedGlass";
import { ContactButton } from "@/components/ui/ContactButton";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { ServiceStack } from "./ServiceStack";

const services = [
  {
    name: "Attract", title: "Help customers find you.",
    description: "Make your business easy to find and\u00a0understand.",
    items: ["Clear website structure", "Landing pages", "Search-friendly setup", "Clear service pages"],
  },
  {
    name: "Convert", title: "Help customers get in touch.",
    description: "Show customers what you offer and how to reach you.",
    items: ["Clear page layouts", "Simple quote and booking requests", "Clear next steps", "Easy-to-find contact details"],
  },
  {
    name: "Improve", title: "Make your website easier to use.",
    description: "Fix confusing menus, unclear pages and awkward mobile layouts.",
    items: ["Website reviews", "Easy mobile browsing", "Accessible website design", "Clear menus"],
  },
];
const faqs = [
  ["What does Le Fond Studio do?", "We design and build new websites, and redesign existing ones. We work with clinics, trades and local service businesses, so customers can see what you do and get in touch."],
  ["Do I need a new website?", "Not always. We review your current site first. Some problems need small changes; others need a redesign."],
  ["Can you help us get more enquiries?", "We make your services clear and help customers contact you. Enquiries also depend on how many people visit and what your business offers."],
  ["How long does a project take?", "A focused landing page can take around 10 business days. Larger projects depend on the work and content needed. We agree the timeline upfront."],
  ["Do you work with businesses outside South Africa?", "Yes. We work remotely, and you can share your budget in ZAR, USD, GBP or EUR."],
  ["How do we get started?", "Have a website? Request a free audit and we’ll email you our feedback. Need a new one? Request a quote."],
];
const process = [
  ["Discover", "Tell us how your business works and what you need."],
  ["Review", "We check your site and find what needs work."],
  ["Design & build", "We build your new site or improve your current one."],
  ["Improve", "We review the site and make agreed improvements."],
];

const industries = [
  ["Trades & builders", "/website-design-for-tradesmen"],
  ["Dental practices", "/dental-website-design"],
  ["Construction companies", "/contractor-website-design"],
  ["Medical & specialist practices", "/medical-practice-website-design"],
  ["Local service businesses", "/website-redesign"],
  ["Orthodontic practices", "/orthodontist-website-design"],
  ["Orthotic practices", "/orthotics-website-design"],
];

function List({ items }) {
  return <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>;
}
function Section({ id, title, children }) {
  return <section className="sf-section" id={id}><div className="sf-container"><div className="sf-heading"><h2>{title}</h2></div>{children}</div></section>;
}
function Actions() {
  return <div className="actions"><ContactButton channel="audit" /><ContactButton channel="quote" secondary /></div>;
}
const search = [
  ["Clear service\u00a0pages", "Each main service gets its own page, written in words customers use."],
  ["Accurate business details", "Your name, address, phone number and hours match everywhere they appear."],
  ["Google Business Profile", "We help you check that your profile is complete and links to the right pages."],
  ["Pages search engines can read", "Clear headings, page titles and structure show what each page is about."],
];

export function StudioHome() {
  return (
    <div className="sf-home">
      <JsonLd data={faqSchema(faqs)} />
      <section className="sf-hero sf-wide sf-hero-text-only sf-hero-glass" id="hero">
        <div className="sf-hero-copy">
          <div className="hero-stage" data-glass-stage>
            <FlutedGlass />
            <h1>Make it easy for customers to <em>say yes.</em></h1>
            <p className="hero-support">New websites and redesigns for clinics, trades and local service businesses.</p>
            <div className="hero-primary-actions"><div className="actions"><ContactButton channel="audit" /><Link className="button hero-quote" href="/#quote">Get a Quote</Link></div></div>
          </div>
        </div>
      </section>

      <Section id="projects" title="See what we build.">
        <ProjectCards />
        <div className="section-link"><Link className="text-link" href="/work">Explore our website projects <Icon name="arrowUpRight" /></Link></div>
      </Section>

      <Section id="industries" title="Who we help.">
        <div className="sf-industry-pills">{industries.map(([name, href]) => <Link key={name} href={href}>{name}<Icon name="arrowUpRight" /></Link>)}</div>
      </Section>

      <section className="sf-about" id="about-le-fond"><div className="hero-intro">
        <p>Your website should show what you do and how to reach you. We’re based in East London, South Africa, and work with businesses here and abroad.</p>
        <div className="hero-actions">
          <a className="sf-small-link" href="#how-it-works">See How We Work <Icon name="arrowUpRight" /></a>
        </div>
      </div></section>

      <Section id="services" title="A clear website. An easier next step.">
        <ServiceStack services={services} />
        <div className="related-links"><Link href="/website-redesign">Website redesign services</Link><Link href="/pricing">What affects website redesign cost?</Link></div>
      </Section>


      <Section id="problem" title="Is your website making things harder?">
        <p className="pricing-intro">Customers leave when they can’t find what they need.</p>
        <div className="sf-comparison">
          <div><h3>What gets in the way.</h3><List items={["Unclear services", "Hard-to-find information", "No simple way to call or request a\u00a0quote"]} /></div>
          <div><h3>Make it easy to choose you.</h3><List items={["Clear service information", "Helpful answers", "Easy ways to get in touch"]} /></div>
        </div>
      </Section>

      <Section id="get-found" title="Get found on Google and in AI answers.">
        <p className="pricing-intro">Search engine optimisation (SEO) helps Google understand your website. Answer engine optimisation (AEO) makes your information easier for AI tools to read and use. Both start with clear, accurate pages.</p>
        <div className="sf-process">{search.map(([title, description]) => <article key={title}><h3>{title}</h3><p>{description}</p></article>)}</div>
        <p className="section-note">Google and AI tools decide what they show. We can’t promise rankings or AI mentions.</p>
      </Section>

      <div className="sf-container"><div className="sf-callout">
        <h2>See your website as a new customer does.</h2>
        <p>Get a free audit with clear feedback by email.</p>
        <Actions />
      </div></div>

      <Section id="how-it-works" title="How we work.">
        <div className="sf-process">{process.map(([title, description]) => <article key={title}><h3>{title}</h3><p>{description}</p></article>)}</div>
      </Section>

      <section className="sf-section" id="meet-mish"><div className="sf-container founder-section">
        <Image src="/images/mihle-mncunzwa.jpeg" alt="Mish, the designer and developer behind Le Fond Studio" width={480} height={720} sizes="(max-width: 700px) 80vw, 360px" />
        <div><h2>Meet Mish.</h2><p>I’m Mish, the designer and developer behind Le Fond. The person who listens to how your business works is the same person who builds your website.</p><Link className="text-link" href="/about">More about Mish</Link></div>
      </div></section>

      <Section id="quote" title="Tell us what you need.">
        <div className="quote-layout quote-layout-form-only">
          <EnquiryForm />
        </div>
      </Section>

      <Section id="faq" title="Good questions. Clear answers.">
        <div className="faq">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
      </Section>

      <Section id="guides" title="Not sure where to start?">
        <article className="guide-card"><h3><Link href="/guides/why-your-website-is-not-getting-enquiries">Why is my website not getting enquiries?</Link></h3><p>Check what brings people to your site and what stops them getting in touch.</p><Link className="text-link" href="/guides/why-your-website-is-not-getting-enquiries">Read the website guide</Link></article>
      </Section>

      <section id="contact" className="sf-container sf-last"><div className="sf-callout">
        <h2>Ready for a better website?</h2>
        <Actions />
      </div></section>
    </div>
  );
}
