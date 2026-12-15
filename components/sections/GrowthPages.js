import { Icon } from "@/components/ui/Icon";
import Link from "next/link";
import { ContactButton } from "@/components/ui/ContactButton";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
function Top() { return null; }
function ContactSection() { return <section className="sf-section"><div className="sf-container"><div className="sf-callout"><h2>Let’s build a better customer journey.</h2><p>Tell us what your business needs and we’ll recommend a considered way forward.</p><div className="actions"><Link className="button" href="/#quote">Get a Quote</Link><ContactButton label="Book a Discovery Call" /></div></div></div></section>; }
export function AboutPage() {
  return (
    <>
      <section className="inner-hero">
        <div className="wrap">
          <p className="kicker">About Le Fond</p>
          <h1>
            Small by design.
            <br />
            <span className="muted">
              Serious about
              <br />
              what we build.
            </span>
          </h1>
          <p className="lede">
            Le Fond designs digital experiences that help businesses attract the right customers, turn website visits into meaningful enquiries and improve the journey from discovery to purchase.
          </p>
          <div className="actions">
            <ContactButton />
            <a href="/#how-it-works" className="text-link">
              Explore our approach
            </a>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <Top label="Our approach" index="01" />
          <h2 className="headline">
            Focused on the process.
            <br />
            <span className="muted">Grounded in your business.</span>
          </h2>
          <div className="about-principles">
            {[
              [
                "01",
                "Start with the gap",
                "Map the customer journey before choosing the technology. A website, CRM and automation should serve one clear process.",
              ],
              [
                "02",
                "Keep people in control",
                "Use automation for repeatable steps and AI for bounded assistance. Route judgement and sensitive questions to the right person.",
              ],
              [
                "03",
                "Define the work",
                "Agree the audience, scope, responsibilities and project goals before building.",
              ],
              [
                "04",
                "Make the next step visible",
                "Build around clear ownership, useful reporting and ongoing improvements. Measure the work without inventing guarantees.",
              ],
            ].map(([n, t, d]) => (
              <article key={n}>
                <span className="kicker">{n}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <ContactSection />
    </>
  );
}
export function ContactPage() {
  return <><section className="inner-hero"><div className="wrap"><h1>Let’s talk about your project.</h1><p className="lede">Tell us about your business, your goals and the digital experience you want to improve. We’ll recommend an approach and prepare a tailored quote.</p></div></section><section className="sf-section" id="quote"><div className="sf-container quote-layout"><div className="quote-context"><h2>A considered starting point.</h2><p>Share your project needs, budget and timeline so we can understand the fit and the scope.</p><div className="actions"><ContactButton label="Book a Discovery Call" /><ContactButton channel="whatsapp" label="WhatsApp · 067 258 1883" secondary /></div><p>South Africa · Working internationally</p></div><EnquiryForm /></div></section></>;
}
export function LegalPage({ type }) {
  const privacy = type === "privacy";
  return (
    <>
      <section className="inner-hero">
        <div className="wrap">
          <p className="kicker">Website preview</p>
          <h1>{privacy ? "Privacy Policy" : "Terms"}</h1>
          <p className="lede">
            {privacy
              ? "Privacy information for this design preview."
              : "Information about using this design preview."}{" "}
            The final business policy will be provided before public launch.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap prose">
          {privacy ? (
            <>
              <h2>Contact details and enquiries</h2>
              <p>
                WhatsApp and email links open the relevant communication
                service. Booking links open Cal.com. Audit requests open a prefilled WhatsApp draft. The enquiry form passes the details you enter to WhatsApp for you to review and send; this website does not store the enquiry. The quote form asks for project goals, budget, timing, decision-making role and business contact information. These details stay in the form until you choose to open a WhatsApp draft.
              </p>
              <h2>Theme preference</h2>
              <p>
                The site stores your chosen dark or light theme in your
                browser’s local storage under “lefond-studio-theme”. This
                preference stays on this device and can be cleared through your
                browser settings.
              </p>
              <h2>Before collecting enquiries</h2>
              <p>
                The final policy must identify the business contact, the
                information collected, its purpose, recipients, retention
                arrangements and the way to make a privacy request. Those
                details will be supplied when the contact and form services are
                connected.
              </p>
            </>
          ) : (
            <>
              <h2>A preview, not a live service</h2>
              <p>
                This website demonstrates the proposed Le Fond services and
                design. Contact links open Cal.com, WhatsApp or your email app.
                Simulated workflows do not place orders, book appointments or
                send communications.
              </p>
              <h2>Scope and indicative pricing</h2>
              <p>
                Quotes are prepared after reviewing your project requirements and depend on agreed scope.
                Software licences, usage, media spend and applicable VAT are
                confirmed in a proposal. No lead volume, revenue or conversion
                result is guaranteed.
              </p>
              <h2>Final engagement terms</h2>
              <p>
                Project scope, deliverables, responsibilities, payment, support,
                data handling and other engagement terms must be agreed before
                work starts. This preview does not replace those agreements.
              </p>
            </>
          )}
          <div className="actions">
            <Link href="/contact" className="button secondary">
              Contact options <Icon name="arrowUpRight" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
