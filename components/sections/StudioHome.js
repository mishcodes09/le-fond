import { Icon } from "@/components/ui/Icon";
import { ContactButton } from "@/components/ui/ContactButton";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { ServiceStack } from "./ServiceStack";

const services = [
  {
    name: "Attract", title: "Get discovered by the right people.",
    description: "Make your business easy to find and understand.",
    items: ["Clear website structure", "Landing pages", "Search-friendly setup", "Clear service pages"],
  },
  {
    name: "Convert", title: "Turn interest into action.",
    description: "Give visitors the confidence and direction to get in touch.",
    items: ["Design that guides action", "Easier website use", "Clear next steps", "Content that builds trust"],
  },
  {
    name: "Improve", title: "Make every interaction easier.",
    description: "Improve how people navigate, find information and use your website.",
    items: ["Website experience reviews", "Easy mobile browsing", "Accessible website design", "Clear menus and paths"],
  },
];
const faqs = [
  ["What does Le Fond Studio do?", "We design websites and improve digital experiences. Customers can find what they need and get in touch."],
  ["Do I need a new website?", "Not always. We review your current site first. Some problems need small changes; others need a redesign."],
  ["Can you help us get more enquiries?", "We make it easier to contact you. More visits and sales also depend on demand and your offer."],
  ["How long does a project take?", "A focused landing page can take around 10 business days. Larger projects depend on the work and content needed. We agree the timeline upfront."],
  ["How do we get started?", "Request a quote or book a discovery call. We’ll review your needs and recommend a scope."],
];
const process = [
  ["Discover", "Understand your business and customers."],
  ["Review", "Find what gets in the way."],
  ["Design & build", "Design and improve your digital experience."],
  ["Improve", "Review what works and keep improving."],
];

function List({ items }) {
  return <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>;
}
function Section({ id, title, children }) {
  return <section className="sf-section" id={id}><div className="sf-container"><div className="sf-heading"><h2>{title}</h2></div>{children}</div></section>;
}
function Actions() {
  return <div className="actions"><ContactButton channel="quote" /><ContactButton label="Book a Discovery Call" secondary /></div>;
}

export function StudioHome() {
  return (
    <div className="sf-home">
      <section className="sf-hero sf-wide sf-hero-text-only" id="hero">
        <div className="sf-hero-copy">
          <h1>Turn website visitors<br /> into qualified <em>enquiries.</em></h1>
          <div className="hero-primary-actions"><Actions /></div>
          <div className="hero-intro">
            <p>We build websites and improve digital experiences that help customers get in touch.</p>
            <div className="hero-actions">
              <a className="sf-small-link" href="#how-it-works">Explore Our Approach <Icon name="arrowUpRight" /></a>
            </div>
          </div>
        </div>
      </section>

      <Section id="services" title="Better experiences. More meaningful enquiries.">
        <ServiceStack services={services} />
      </Section>

      <Section id="problem" title="Attention needs a next step.">
        <p className="pricing-intro">Visitors leave when the journey isn’t clear.</p>
        <div className="sf-comparison">
          <div><h3>Interest gets lost.</h3><List items={["Unclear services", "Hard-to-find information", "No simple way to enquire"]} /></div>
          <div><h3>Make it easy to choose you.</h3><List items={["Clear service information", "Trust at every step", "A simple route to contact"]} /></div>
        </div>
      </Section>

      <div className="sf-container"><div className="sf-callout">
        <h2>Give your next customer a clear next step.</h2>
        <p>Let’s find what’s getting in the way.</p>
        <Actions />
      </div></div>


      <Section id="how-it-works" title="A clear plan. A better experience.">
        <div className="sf-process">{process.map(([title, description]) => <article key={title}><h3>{title}</h3><p>{description}</p></article>)}</div>
      </Section>

      <Section id="quote" title="A quote built around your business.">
        <div className="quote-layout">
          <div className="quote-context">
            <p>Pricing depends on your pages, design and features. Share your needs for a clear quote.</p>
            <div className="quote-pricing-guide">
              <h3>What affects the price?</h3>
              <List items={["Pages and content", "Design and features", "Access needs", "Your timeline"]} />
              <p>Your quote lists the work, timeline and full cost. Any hosting or software fees are shown separately.</p>
            </div>
          </div>
          <EnquiryForm />
        </div>
      </Section>

      <Section id="industries" title="Designed around the way your customers buy.">
        <div className="sf-industry-pills">{["Healthcare", "Dental", "Home services", "Solar & renewable energy", "Security", "Professional services", "B2B"].map(name => <a key={name} href="#quote">{name}<Icon name="arrowUpRight" /></a>)}</div>
      </Section>

      <Section id="faq" title="Good questions. Clear answers.">
        <div className="faq">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
      </Section>

      <section id="contact" className="sf-container sf-last"><div className="sf-callout">
        <h2>Ready for a better customer journey?</h2>
        <Actions />
      </div></section>
    </div>
  );
}
