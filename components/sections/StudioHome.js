import Link from "next/link";
import Image from "next/image";
import { ProjectCards } from "./ProjectCards";
import { JsonLd } from "@/components/ui/JsonLd";
import { faqSchema } from "@/lib/seo";
import { site } from "@/lib/site";
import { Icon } from "@/components/ui/Icon";
import { ContactButton } from "@/components/ui/ContactButton";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { ServiceStack } from "./ServiceStack";

const services = [
  {
    name: "Attract", title: "Help patients find you.",
    description: "Make your practice easy to find and\u00a0understand.",
    items: ["Clear website structure", "Landing pages", "Search-friendly setup", "Clear treatment pages"],
  },
  {
    name: "Convert", title: "Help patients get in touch.",
    description: "Show patients what you offer and how to reach you.",
    items: ["Clear page layouts", "Simple appointment requests", "Clear next steps", "Helpful visit information"],
  },
  {
    name: "Improve", title: "Make your website easier to use.",
    description: "Fix confusing menus, unclear pages and awkward mobile layouts.",
    items: ["Website reviews", "Easy mobile browsing", "Accessible website design", "Clear menus"],
  },
];
const faqs = [
  ["What does Le Fond Studio do?", "We design and build websites for private healthcare practices. We also improve existing ones, so patients can find information and get in touch."],
  ["Do I need a new website?", "Not always. We review your current site first. Some problems need small changes; others need a redesign."],
  ["Can you help us get more enquiries?", "We make your treatments clear and help patients contact you. Enquiries also depend on how many people visit and what your practice offers."],
  ["How long does a project take?", "A focused landing page can take around 10 business days. Larger projects depend on the work and content needed. We agree the timeline upfront."],
  ["How do we get started?", "Start with the free clinic checklist. If you’d like us to review your site for you, request a free audit. For a new website, request a quote."],
];
const process = [
  ["Discover", "Tell us how your practice works and what you need."],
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
function Actions() {
  return <div className="actions"><ContactButton channel="clinicCheck" /><ContactButton channel="quote" secondary /></div>;
}
const search = [
  ["Clear treatment\u00a0pages", "Each main treatment gets its own page, written in words patients use."],
  ["Accurate practice details", "Your name, address, phone number and hours match everywhere they appear."],
  ["Google Business Profile", "We help you check that your profile is complete and links to the right pages."],
  ["Pages search engines can read", "Clear headings, page titles and structure show what each page is about."],
];

export function StudioHome() {
  return (
    <div className="sf-home">
      <JsonLd data={faqSchema(faqs)} />
      <section className="sf-hero sf-wide sf-hero-text-only" id="hero">
        <div className="sf-hero-copy">
          <h1>Websites that help patients find and choose <em>your clinic.</em></h1>
          <p className="hero-support">Web design, SEO and AI search for dental, orthodontic, orthotic and specialist practices.</p>
          <div className="hero-primary-actions hero-single-action"><div className="actions"><ContactButton channel="clinicCheck" /></div><Link className="text-link" href="/#quote">Get a Quote</Link></div>
          <div className="hero-intro">
            <p>{site.summary} We work with clinics across South Africa and abroad.</p>
            <div className="hero-actions">
              <a className="sf-small-link" href="#how-it-works">See How We Work <Icon name="arrowUpRight" /></a>
            </div>
          </div>
        </div>
      </section>

      <Section id="projects" title="See what we build.">
        <ProjectCards conceptsOnly />
        <div className="section-link"><Link className="text-link" href="/work">Explore our website projects <Icon name="arrowUpRight" /></Link></div>
      </Section>

      <Section id="services" title="A clear website. An easier next step.">
        <ServiceStack services={services} />
        <div className="related-links"><Link href="/website-redesign">Website redesign services</Link><Link href="/pricing">What affects website redesign cost?</Link></div>
      </Section>


      <Section id="problem" title="Is your website making things harder?">
        <p className="pricing-intro">Patients leave when they can’t find what they need.</p>
        <div className="sf-comparison">
          <div><h3>What gets in the way.</h3><List items={["Unclear treatments", "Hard-to-find information", "No simple way to request an\u00a0appointment"]} /></div>
          <div><h3>Make it easy to choose you.</h3><List items={["Clear treatment information", "Helpful answers", "Easy ways to get in touch"]} /></div>
        </div>
      </Section>

      <Section id="get-found" title="Get found on Google and in AI answers.">
        <p className="pricing-intro">Search engine optimisation (SEO) helps Google understand your website. Answer engine optimisation (AEO) makes your information easier for AI tools to read and use. Both start with clear, accurate pages.</p>
        <div className="sf-process">{search.map(([title, description]) => <article key={title}><h3>{title}</h3><p>{description}</p></article>)}</div>
        <p className="section-note">Google and AI tools decide what they show. We can’t promise rankings or AI mentions.</p>
      </Section>

      <section className="sf-section service-inclusions" id="health-advertising"><div className="sf-container editorial-split">
        <div><h2>Written with health advertising rules in mind.</h2><p>Healthcare practices have to be careful about what they say online. We keep the wording factual and easy to check.</p><p>This is careful writing, not legal advice or a compliance certificate. Your practice stays responsible for what it publishes.</p><Link className="text-link" href="/guides/hpcsa-website-wording">Read our guide to HPCSA website wording</Link></div>
        <ul className="service-checklist"><li>No “best” claims</li><li>No guarantees</li><li>No promotional offers</li><li>Your practice approves all content before publishing</li></ul>
      </div></section>

      <div className="sf-container"><div className="sf-callout">
        <h2>See your website as a new patient does.</h2>
        <p>Ten questions, about 15 minutes.</p>
        <Actions />
      </div></div>

      <Section id="how-it-works" title="How we work.">
        <div className="sf-process">{process.map(([title, description]) => <article key={title}><h3>{title}</h3><p>{description}</p></article>)}</div>
      </Section>

      <section className="sf-section" id="meet-mish"><div className="sf-container founder-section">
        <Image src="/images/mihle-mncunzwa.jpeg" alt="Mish, the designer and developer behind Le Fond Studio" width={480} height={720} sizes="(max-width: 700px) 80vw, 360px" />
        <div><h2>Meet Mish.</h2><p>I’m Mihle “Mish” Mncunzwa, the designer and developer behind Le Fond. The person who listens to how your practice works is the same person who builds your website.</p><Link className="text-link" href="/about">More about Mish</Link></div>
      </div></section>

      <Section id="quote" title="Tell us what you need.">
        <div className="quote-layout quote-layout-form-only">
          <EnquiryForm />
        </div>
      </Section>

      <Section id="industries" title="Websites for clinics like yours.">
        <div className="sf-industry-pills">{[["Dental practices", "/dental-website-design"], ["Orthodontic practices", "/orthodontist-website-design"], ["Orthotic practices", "/orthotics-website-design"], ["Medical & specialist practices", "/medical-practice-website-design"]].map(([name, href]) => <Link key={name} href={href}>{name}<Icon name="arrowUpRight" /></Link>)}</div>
      </Section>

      <Section id="faq" title="Good questions. Clear answers.">
        <div className="faq">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
      </Section>

      <Section id="guides" title="Not sure where to start?">
        <article className="guide-card"><h3><Link href="/guides/why-your-website-is-not-getting-enquiries">Why is my website not getting enquiries?</Link></h3><p>Check what brings patients to your site and what stops them getting in touch.</p><Link className="text-link" href="/guides/why-your-website-is-not-getting-enquiries">Read the website guide</Link></article>
      </Section>

      <section id="contact" className="sf-container sf-last"><div className="sf-callout">
        <h2>Ready to improve your clinic’s website?</h2>
        <Actions />
      </div></section>
    </div>
  );
}
