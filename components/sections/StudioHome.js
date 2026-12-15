import { Icon } from "@/components/ui/Icon";
import { ContactButton } from "@/components/ui/ContactButton";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { ServiceStack } from "./ServiceStack";

const services = [
  {
    name: "Attract", title: "Get discovered by the right people.",
    description: "Make your business easy to find and understand.",
    items: ["Strategic website structure", "Landing pages", "Search-friendly foundations", "Clear service positioning"],
  },
  {
    name: "Convert", title: "Turn interest into action.",
    description: "Give visitors the confidence and direction to get in touch.",
    items: ["Conversion-focused design", "User experience optimisation", "Clear calls to action", "Trust-building content"],
  },
  {
    name: "Improve", title: "Make every interaction easier.",
    description: "Improve how people navigate, find information and use your website.",
    items: ["Digital experience audits", "Mobile usability", "Accessibility improvements", "Clearer navigation and user journeys"],
  },
];
const faqs = [
  ["What does Le Fond Studio do?", "We design websites and improve digital experiences, making it easier for customers to find information, explore your services and get in touch."],
  ["Do I need a new website?", "Not always. We review your current site first. Some problems need small changes; others need a redesign."],
  ["Can you help us get more enquiries?", "We make it easier for suitable customers to enquire. Traffic, demand and your offer also matter; design alone cannot guarantee enquiries or sales."],
  ["How long does a project take?", "A focused landing page can take around 10 business days. Larger projects depend on scope and content readiness. We agree the timeline upfront."],
  ["How do we get started?", "Request a quote or book a discovery call. We’ll review your needs and recommend a scope."],
];
const process = [
  ["Discover", "Understand your business and customers."],
  ["Diagnose", "Find the friction in your current journey."],
  ["Design & build", "Design and improve your digital experience."],
  ["Optimise", "Review what works and keep improving."],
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
              <ContactButton channel="quote" />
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
            <p>Share your project, budget and timeline. We’ll recommend a scope and prepare a tailored quote.</p>
            <details className="quote-scope">
              <summary>What affects the cost?</summary>
              <List items={["Pages and content", "Custom design and features", "Content and accessibility needs", "Launch timeline"]} />
              <p>Your proposal confirms the scope, timeline and cost, including any separate hosting or software fees.</p>
            </details>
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
