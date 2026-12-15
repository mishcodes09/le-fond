import { Icon } from "@/components/ui/Icon";
import { ContactButton } from "@/components/ui/ContactButton";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { CustomerCareCard } from "./CustomerCareCard";

const services = [
  ["ATTRACT", "Get discovered by the right people.", "Make it easier for potential customers to find your business, understand what you offer and recognise why you’re the right choice.", ["Strategic website structure", "Landing pages", "Search-friendly website foundations", "Clear service positioning"], "Explore Discovery"],
  ["CONVERT", "Turn interest into action.", "Give website visitors the information, confidence and direction they need to become genuine enquiries.", ["Conversion-focused website design", "User experience optimisation", "Strategic calls to action", "Trust-building content and testimonials"], "Explore Conversion"],
  ["FOLLOW THROUGH", "Take the customer journey further.", "Create a smoother transition from enquiry to conversation, quotation and purchase.", ["Enquiry management", "Booking and quotation workflows", "Email and WhatsApp integrations", "Follow-up automation"], "Explore Customer Workflows"],
];
const faqs = [
  ["What does Le Fond Studio actually do?", "We help established businesses improve their digital customer journeys. This includes website design and development, conversion optimisation, enquiry capture and customer communication workflows."],
  ["Do you only build websites?", "No. Websites are one part of what we do. We also examine the experience surrounding the website, including how customers discover your business, submit enquiries and move towards purchasing."],
  ["My website already exists. Do I need a new one?", "Not necessarily. We first assess your existing website and identify what needs improvement. Sometimes a few strategic changes can address the problem. Other projects may require a more comprehensive redesign."],
  ["Can you help us get more enquiries?", "We design experiences intended to make it easier for suitable customers to understand your services and enquire. If your problem is low website traffic, we’ll identify that too. Website design alone cannot guarantee additional traffic or sales."],
  ["What is a qualified enquiry?", "A qualified enquiry is a potential customer’s request that meets agreed criteria for your business, such as service requirements, location, budget or project timing. The criteria depend on the business."],
  ["Do you offer automation?", "Yes. We can connect enquiry forms, CRM systems, booking tools, email and WhatsApp workflows where appropriate. Automation supports your team rather than replacing important human interactions."],
  ["Do you work with businesses outside South Africa?", "Yes. Le Fond Studio works with South African and international businesses. Project scope, communication and payment arrangements are confirmed during consultation."],
  ["How long does a project take?", "Timelines depend on complexity, content readiness and the agreed scope. Our focused landing page projects can be delivered within approximately 10 business days. Larger projects require a separately agreed timeline."],
  ["What happens after launch?", "We provide the agreed launch support for your project. Businesses that need continued assistance can discuss ongoing maintenance, optimisation and system improvements."],
  ["How do we get started?", "Request a tailored quote or book a discovery call. We’ll discuss your business, understand your current customer journey and identify opportunities for improvement."],
];
function List({ items }) { return <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>; }
function Section({ id, title, children }) { return <section className="sf-section" id={id}><div className="sf-container"><div className="sf-heading"><h2>{title}</h2></div>{children}</div></section>; }
function Actions() { return <div className="actions"><ContactButton label="Book a Discovery Call" /><ContactButton channel="audit" secondary /></div>; }
export function StudioHome() {
  return <div className="sf-home">
    <section className="sf-hero sf-wide sf-hero-text-only" id="hero"><div className="sf-hero-copy">
      <h1>Turn website visitors<br /> into qualified <em>enquiries.</em></h1>
      <div className="hero-intro">
      <p>We design digital experiences that help businesses attract the right customers, convert interest into enquiries and improve the journey from first discovery to purchase.</p>
      <div className="hero-actions"><ContactButton label="Improve My Customer Journey" />
      <a className="sf-small-link" href="#services">Explore Our Approach <Icon name="arrowUpRight" /></a></div>
      </div>
    </div></section>
    <Section id="services" title="Better experiences. More meaningful enquiries.">
      <p className="pricing-intro">We look beyond the website itself. We examine how customers discover your business, interact with your brand and move towards making a purchasing decision.</p>
      <div className="sf-benefits">{services.map(([name, title, description, items, cta]) => <article key={name}><span className="sf-card-number">{name.toLowerCase().replace(/^./, c => c.toUpperCase())}.</span><h3>{title}</h3><p>{description}</p><div className="benefit-form"><List items={items} /></div><a href="#quote">{cta} <Icon name="arrowUpRight" /></a></article>)}</div>
    </Section>
    <Section id="problem" title="Getting website visitors is only the beginning.">
      <p className="pricing-intro">Your website might be attracting attention, but what happens when someone arrives?</p><p className="pricing-intro">When the experience is disconnected, potential customers can lose interest before they ever contact your business.</p>
      <div className="sf-comparison"><div><h3>Interest arrives. Opportunities disappear.</h3><List items={["Visitors struggle to understand your services.", "Important information is difficult to find.", "There is no clear next step.", "Enquiry forms create unnecessary friction.", "Customers have to contact you to ask basic questions.", "Enquiries arrive without enough context to respond effectively."]} /></div><div><h3>Clearer journeys. Better opportunities.</h3><List items={["Visitors understand what you offer.", "Important information is easy to access.", "Calls to action guide customers forward.", "Enquiry forms collect meaningful information.", "Trust is established throughout the experience.", "Your team has a clearer process for handling enquiries."]} /></div></div>
      <div className="sf-editorial"><h3>One connected customer experience.</h3><p>We bring together strategy, design, development and business systems to create a more effective journey from first discovery to purchase.</p></div><p className="sf-centred-copy">DISCOVER. EXPLORE. ENQUIRE. CONVERT.</p>
    </Section>
    <div className="sf-container"><div className="sf-callout"><h2>Your next customer might already be on your website.</h2><p>The question is whether your digital experience is giving them a reason to take the next step.</p><p>Let’s identify what’s working, what’s getting in the way and where your business has opportunities to improve.</p><Actions /></div></div>
    <section className="sf-section" id="ai"><div className="sf-container"><CustomerCareCard /></div></section>
    <Section id="how-it-works" title="A considered approach. A clearer customer journey."><p className="pricing-intro">Every project begins with understanding the business problem, not choosing a website template.</p><div className="sf-process">{[
      ["DISCOVER", "Understand your business and customers.", "We learn how customers currently find your business, what they experience and where opportunities are being lost."],
      ["DIAGNOSE", "Identify the friction.", "We assess your website, messaging, customer journey and enquiry process to identify areas that need improvement."],
      ["DESIGN & BUILD", "Create a better experience.", "We design and develop the digital touchpoints, conversion experiences and systems needed to support your customer journey."],
      ["OPTIMISE", "Learn, measure and improve.", "We review the experience, assess available performance data and identify further opportunities for improvement."],
    ].map(([name, title, description]) => <article key={name}><span>{name.toLowerCase().replace(/^./, c => c.toUpperCase())}</span><h3>{title}</h3><p>{description}</p></article>)}</div></Section>
    <Section id="quote" title="A quote built around your business."><div className="quote-layout"><div className="quote-context"><p>Tell us what you’re planning, what you need to improve and when you’d like to get started. We’ll use those details to understand the fit and prepare a tailored project quote.</p><h3>Clear scope. Considered recommendations.</h3><p>Your budget, goals and timeline help us recommend an approach that makes sense for your business.</p><p>No fixed packages. We quote for the work you need.</p></div><EnquiryForm /></div></Section>
    <Section id="industries" title="Designed around the way your customers buy."><p className="pricing-intro">Different industries have different buying behaviours. We consider those differences when designing the experience.</p><div className="sf-industry-pills">{["Healthcare", "Dental", "Home services", "Solar & renewable energy", "Security", "Professional services", "B2B"].map(t => <a key={t} href="#quote">{t}<Icon name="arrowUpRight" /></a>)}</div><p className="sf-centred-copy">Whether your customers need a consultation, quotation, appointment or project proposal, we design the journey around what they need to make an informed decision.</p></Section>
    <Section id="faq" title="Good questions. Clear answers."><div className="faq">{faqs.map(([q,a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></Section>
    <section id="contact" className="sf-container sf-last"><div className="sf-callout"><h2>Your next customer is looking for a reason to choose you.</h2><p>Let’s make sure your digital experience gives them one.</p><Actions /></div></section>
  </div>;
}
