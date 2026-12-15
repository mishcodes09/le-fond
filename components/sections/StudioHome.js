import { Icon } from "@/components/ui/Icon";
import { ContactButton } from "@/components/ui/ContactButton";
import { Workflow } from "./Workflow";
import { CustomerCareCard } from "./CustomerCareCard";
import { Showcase } from "./Showcase";

const services = [
  ["ATTRACT", "Get discovered by the right people.", "Make it easier for potential customers to find your business, understand what you offer and recognise why you’re the right choice.", ["Strategic website structure", "Landing pages", "Search-friendly website foundations", "Clear service positioning"], "Explore Discovery"],
  ["CONVERT", "Turn interest into action.", "Give website visitors the information, confidence and direction they need to become genuine enquiries.", ["Conversion-focused website design", "User experience optimisation", "Strategic calls to action", "Trust-building content and testimonials"], "Explore Conversion"],
  ["QUALIFY", "Make every enquiry more meaningful.", "Help your business understand who is enquiring, what they need and whether they’re a good fit.", ["Smart enquiry forms", "Lead qualification questions", "BANT-inspired qualification workflows", "CRM and lead capture integrations"], "Explore Lead Qualification"],
  ["FOLLOW THROUGH", "Take the customer journey further.", "Create a smoother transition from enquiry to conversation, quotation and purchase.", ["Enquiry management", "Booking and quotation workflows", "Email and WhatsApp integrations", "Follow-up automation"], "Explore Customer Workflows"],
];
const essentials = ["One focused landing page", "Strategic calls to action", "Enquiry form and WhatsApp integration", "Basic lead capture pipeline", "Automatic enquiry confirmation", "Basic enquiry tracking", "Team handover session", "30 days of launch support"];
const packages = [
  ["ENQUIRY ESSENTIALS", "Give customers a clearer way to enquire.", "For businesses that need a focused landing page and a better way to capture incoming interest.", "R5,500", "Includes:", essentials, "Improve My Enquiry Experience"],
  ["BOOKING & FOLLOW-UP", "Connect enquiries to the next step.", "For businesses that already receive enquiries but need a more organised way to qualify, manage and follow up with potential customers.", "R9,500", "Everything in Enquiry Essentials, plus:", ["Lead qualification questions", "One booking or quotation workflow", "One automated follow-up sequence", "Clear lead stages", "Appointment or quotation reminders", "Team training", "30 days of launch support"], "Improve My Customer Journey", "Optional ongoing care from R1,500/month."],
  ["CONVERSION FOUNDATION", "Build a stronger digital customer acquisition experience.", "For established businesses ready to improve how they attract, convert and manage potential customers.", "R15,000", "Includes:", ["Website and customer journey audit", "Strategic website structure", "Custom website design and development", "Conversion-focused landing pages", "Clear service positioning", "Strategic calls to action", "Enquiry and lead qualification forms", "Essential business integrations", "Mobile experience optimisation", "Launch and handover"], "Build My Conversion Foundation"],
];
const terms = ["Setup payments: 50% upfront and 50% at launch.", "Starting prices are based on the defined project scope.", "Hosting, software and third-party costs are quoted separately where applicable.", "Additional pages, campaign management, creative production and custom integrations are quoted separately.", "Advertising spend is not included.", "Your proposal confirms the deliverables, timeline and full project cost before work begins.", "Lead volumes, conversion rates and sales outcomes are not guaranteed."];
const faqs = [
  ["What does Le Fond Studio actually do?", "We help established businesses improve their digital customer journeys. This includes website design and development, conversion optimisation, enquiry capture, lead qualification and customer communication workflows."],
  ["Do you only build websites?", "No. Websites are one part of what we do. We also examine the experience surrounding the website, including how customers discover your business, submit enquiries and move towards purchasing."],
  ["My website already exists. Do I need a new one?", "Not necessarily. We first assess your existing website and identify what needs improvement. Sometimes a few strategic changes can address the problem. Other projects may require a more comprehensive redesign."],
  ["Can you help us get more enquiries?", "We design experiences intended to make it easier for suitable customers to understand your services and enquire. If your problem is low website traffic, we’ll identify that too. Website design alone cannot guarantee additional traffic or sales."],
  ["What is a qualified enquiry?", "A qualified enquiry is a potential customer’s request that meets agreed criteria for your business, such as service requirements, location, budget or project timing. The criteria depend on the business."],
  ["Do you offer automation?", "Yes. We can connect enquiry forms, CRM systems, booking tools, email and WhatsApp workflows where appropriate. Automation supports your team rather than replacing important human interactions."],
  ["Do you work with businesses outside South Africa?", "Yes. Le Fond Studio works with South African and international businesses. Project scope, communication and payment arrangements are confirmed during consultation."],
  ["How long does a project take?", "Timelines depend on complexity, content readiness and the agreed scope. Our focused landing page projects can be delivered within approximately 10 business days. Larger projects require a separately agreed timeline."],
  ["What happens after launch?", "We provide the agreed launch support for your project. Businesses that need continued assistance can discuss ongoing maintenance, optimisation and system improvements."],
  ["How do we get started?", "Book a discovery call or request a website audit. We’ll discuss your business, understand your current customer journey and identify opportunities for improvement."],
];
function List({ items }) { return <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>; }
function Section({ id, title, children }) { return <section className="sf-section" id={id}><div className="sf-container"><div className="sf-heading"><h2>{title}</h2></div>{children}</div></section>; }
function Actions() { return <div className="actions"><ContactButton label="Book a Discovery Call" /><ContactButton channel="audit" secondary /></div>; }
export function StudioHome() {
  return <div className="sf-home">
    <section className="sf-hero sf-wide" id="hero"><div className="sf-hero-copy">
      <h1>Turn website visitors into qualified enquiries.</h1>
      <p>We design digital experiences that help businesses attract the right customers, convert interest into enquiries and improve the journey from first discovery to purchase.</p>
      <ContactButton label="Improve My Customer Journey" />
      <a className="sf-small-link" href="#services">Explore Our Approach <Icon name="arrowUpRight" /></a>
      <div className="sf-client-note">We work with a select number of businesses at a time.</div>
      <div className="sf-checks">{["Customer-first experiences", "Conversion-focused design", "Connected business systems"].map(t => <span key={t}><Icon name="check" />{t}</span>)}</div>
    </div><Showcase /></section>
    <Section id="customer-journey" title="Every visitor has a journey. Make it count.">
      <p className="journey-path">Discovery → Website Visit → Consideration → Enquiry → Qualification → Purchase</p>
      <div className="journey-pipeline">{[["Website visitor", "Discovered"], ["Service viewed", "Interested"], ["Enquiry submitted", "Captured"], ["Lead assessed", "Qualified"], ["Proposal sent", "In progress"]].map(([name, status]) => <div key={name}><span>{name}</span><strong>{status}</strong></div>)}</div>
      <p className="sf-centred-copy">A better customer journey doesn’t end when someone clicks your website. It gives them a clear reason and an easy way to take the next step.</p>
    </Section>
    <Section id="services" title="Better experiences. More meaningful enquiries.">
      <p className="pricing-intro">We look beyond the website itself. We examine how customers discover your business, interact with your brand and move towards making a purchasing decision.</p>
      <div className="sf-benefits">{services.map(([name, title, description, items, cta], i) => <article key={name}><span className="sf-card-number">0{i + 1} / {name}</span><h3>{title}</h3><p>{description}</p><div className="benefit-form"><List items={items} /></div><a href="#system">{cta} <Icon name="arrowUpRight" /></a></article>)}</div>
    </Section>
    <Section id="problem" title="Getting website visitors is only the beginning.">
      <p className="pricing-intro">Your website might be attracting attention, but what happens when someone arrives?</p><p className="pricing-intro">When the experience is disconnected, potential customers can lose interest before they ever contact your business.</p>
      <div className="sf-comparison"><div><h3>Interest arrives. Opportunities disappear.</h3><List items={["Visitors struggle to understand your services.", "Important information is difficult to find.", "There is no clear next step.", "Enquiry forms create unnecessary friction.", "Customers have to contact you to ask basic questions.", "Enquiries arrive without enough information to qualify them."]} /></div><div><h3>Clearer journeys. Better opportunities.</h3><List items={["Visitors understand what you offer.", "Important information is easy to access.", "Calls to action guide customers forward.", "Enquiry forms collect meaningful information.", "Trust is established throughout the experience.", "Your team has a clearer process for handling enquiries."]} /></div></div>
      <div className="sf-editorial"><h3>One connected customer experience.</h3><p>We bring together strategy, design, development and business systems to create a more effective journey from first discovery to purchase.</p></div><p className="sf-centred-copy">DISCOVER. EXPLORE. ENQUIRE. QUALIFY. CONVERT.</p>
    </Section>
    <div className="sf-container"><div className="sf-callout"><h2>Your next customer might already be on your website.</h2><p>The question is whether your digital experience is giving them a reason to take the next step.</p><p>Let’s identify what’s working, what’s getting in the way and where your business has opportunities to improve.</p><Actions /></div></div>
    <Section id="system" title="From first click to qualified enquiry."><p className="pricing-intro">Every industry has a different customer journey. Explore how a thoughtfully designed digital experience can help customers move from discovery to purchase.</p><Workflow /><p className="sf-caption">All demonstrations are illustrative design concepts, not live client systems or performance claims.</p></Section>
    <section className="sf-section" id="ai"><div className="sf-container"><CustomerCareCard /></div></section>
    <Section id="how-it-works" title="A considered approach. A clearer customer journey."><p className="pricing-intro">Every project begins with understanding the business problem, not choosing a website template.</p><div className="sf-process">{[
      ["DISCOVER", "Understand your business and customers.", "We learn how customers currently find your business, what they experience and where opportunities are being lost."],
      ["DIAGNOSE", "Identify the friction.", "We assess your website, messaging, customer journey and enquiry process to identify areas that need improvement."],
      ["DESIGN & BUILD", "Create a better experience.", "We design and develop the digital touchpoints, conversion experiences and systems needed to support your customer journey."],
      ["OPTIMISE", "Learn, measure and improve.", "We review the experience, assess available performance data and identify further opportunities for improvement."],
    ].map(([name, title, description], i) => <article key={name}><span>0{i + 1} / {name}</span><h3>{title}</h3><p>{description}</p></article>)}</div></Section>
    <Section id="investment" title="Build what your business needs."><p className="pricing-intro">Whether you’re improving an existing website or connecting your entire customer journey, we’ll recommend an approach based on your business goals and the opportunities we identify.</p><div className="pricing-grid">{packages.map(([name, title, description, price, includes, items, cta, note], i) => <article className="journey-price" key={name}><h3>0{i + 1} / {name}</h3><h4>{title}</h4><p>{description}</p><p className="journey-price-value">From {price} <small>once-off.</small></p><p>{includes}</p><List items={items} />{note && <p>{note}</p>}<ContactButton label={cta} /></article>)}</div><div className="journey-terms"><h3>Payment &amp; project scope</h3><List items={terms} /></div></Section>
    <Section id="industries" title="Designed around the way your customers buy."><p className="pricing-intro">Different industries have different buying behaviours. We consider those differences when designing the experience.</p><div className="sf-industry-pills">{["Healthcare", "Dental", "Home services", "Solar & renewable energy", "Security", "Professional services", "B2B"].map(t => <a key={t} href="#system">{t}<Icon name="arrowUpRight" /></a>)}</div><p className="sf-centred-copy">Whether your customers need a consultation, quotation, appointment or project proposal, we design the journey around what they need to make an informed decision.</p></Section>
    <Section id="faq" title="Good questions. Clear answers."><div className="faq">{faqs.map(([q,a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></Section>
    <section id="contact" className="sf-container sf-last"><div className="sf-callout"><h2>Your next customer is looking for a reason to choose you.</h2><p>Let’s make sure your digital experience gives them one.</p><Actions /></div></section>
  </div>;
}
