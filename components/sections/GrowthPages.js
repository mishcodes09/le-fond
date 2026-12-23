import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import Link from "next/link";
import { site } from "@/lib/site";
import { ContactButton } from "@/components/ui/ContactButton";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
function Top() { return null; }
function ContactSection() { return <section className="sf-section"><div className="sf-container"><div className="sf-callout"><h2>Let’s make your website work better.</h2><p>Tell us what your practice needs.</p><div className="actions"><Link className="button" href="/#quote">Get a Quote</Link><ContactButton label="Book a Discovery Call" /></div></div></div></section>; }
export function AboutPage() {
  return (
    <>
      <section className="inner-hero about-hero">
        <div className="wrap">
          <p className="kicker">About Le Fond</p>
          <h1>Small by design. <span className="muted">Serious about what we build.</span></h1>
          <p className="lede">
            Website design and improvements for private practices, built around your patients.
          </p>
          <p className="service-audience">{site.summary}</p>
          <div className="actions">
            <ContactButton />
            <a href="/#how-it-works" className="text-link">
              See how we work
            </a>
          </div>
        </div>
      </section>
      <section className="sf-section"><div className="sf-container founder-section">
        <Image src="/images/mihle-mncunzwa.jpeg" alt="Mihle Mncunzwa, founder of Le Fond Studio" width={480} height={720} sizes="(max-width: 700px) 80vw, 360px" />
        <div><h2>Meet Mihle “Mish” Mncunzwa.</h2><p>I’m the founder of Le Fond Studio, and its designer and developer. My work brings together website design, development and clearer content.</p><p>Based in East London, Eastern Cape, South Africa, I help dental, orthodontic, orthotic and specialist practices make their websites easier to understand and use. We can work remotely on a new site or improvements to an existing one.</p><Link className="text-link" href="/work">Explore my website projects</Link></div>
      </div></section>
      <section className="section">
        <div className="wrap">
          <Top label="Our approach" index="01" />
          <h2 className="headline">
            Clear steps.
            <br />
            <span className="muted">Built around your&nbsp;practice.</span>
          </h2>
          <div className="about-principles">
            {[
              [
                "01",
                "Understand your\u00a0practice",
                "Learn what your patients need from your website.",
              ],
              [
                "02",
                "Design around people",
                "Help patients find information and get in touch.",
              ],
              [
                "03",
                "Agree the plan",
                "Agree what we’ll build, who does what and when.",
              ],
              [
                "04",
                "Review the result",
                "Check the site together and make agreed improvements.",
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
  return <><section className="inner-hero contact-hero"><div className="wrap"><h1>Let’s talk about your project.</h1><p className="lede">Tell us what you need. We’ll explain the work and send you a quote.</p></div></section><section className="sf-section" id="quote"><div className="sf-container quote-layout"><div className="quote-context"><h2>Start with your website.</h2><p>Share your project, budget and timeline.</p><div className="actions"><ContactButton label="Book a Discovery Call" /><ContactButton channel="whatsapp" secondary /></div><p>{site.location}</p><p>Working internationally</p></div><EnquiryForm /></div></section></>;
}
export function LegalPage({ type }) {
  const privacy = type === "privacy";
  return <>
    <section className="inner-hero"><div className="wrap">
      <h1>{privacy ? "Privacy Policy" : "Website Terms"}</h1>
      <p className="lede">{privacy ? "How we handle your details when you visit or contact us." : "What to expect when you use our website or request our services."}</p>
    </div></section>
    <section className="section"><div className="wrap prose legal-copy">
      <p>Last updated: {privacy ? "23" : "20"} December 2026.</p>
      <h2>Who we are</h2>
      <p>Le Fond Studio is operated by Fond Labs PTY LTD, South Africa. Our business address is 3 Inglenook Place. You can contact us at <a href="mailto:contact@lefondstudio.co.za">contact@lefondstudio.co.za</a>.</p>
      {privacy ? <>
        <h2>What we collect</h2>
        <ul>
          <li>Quote requests: your name, email, project type, goals, budget and timing. Your website and phone number are optional.</li>
          <li>Free audit requests: your website, main concern and email address.</li>
          <li>Clinic website check: your name and email address.</li>
          <li>Website tips: your name, email address and a record that you asked for them. We only collect this if you tick the box on the clinic website check form.</li>
          <li>Messages and bookings: the details you choose to share through email, WhatsApp or Cal.com.</li>
          <li>Technical information: our hosting and form providers may process your IP address, browser details and request time to deliver the site and prevent abuse.</li>
        </ul>
        <p>Required fields help us understand and reply to your request. You can choose not to provide them, but the form cannot be sent without them. Please do not include passwords, payment details or sensitive customer information.</p>
        <h2>How we use your details</h2>
        <p>We use your information to review your request, give you the clinic website check, prepare an audit or quote, reply to you and manage any agreed work. We also use relevant technical information to keep the website secure. Sending a request does not subscribe you to marketing emails.</p>
        <p>We send occasional website tips for clinics only if you tick the optional box. The box starts unticked, and you can get the clinic website check without it. We record this choice separately from your request. You can unsubscribe at any time by replying to an email or writing to <a href="mailto:contact@lefondstudio.co.za">contact@lefondstudio.co.za</a>.</p>
        <h2>Who processes your information</h2>
        <p>Web3Forms processes form submissions and sends them to our business email. Vercel hosts this website. Our email provider handles email replies. If you choose WhatsApp or Cal.com, those services process the information you share with them under their own policies.</p>
        <p>These providers may process information outside South Africa. Web3Forms operates from India and uses international infrastructure. Its <a href="https://web3forms.com/privacy" target="_blank" rel="noopener noreferrer">privacy policy</a> explains its processing and safeguards. We do not sell enquiry details.</p>
        <h2>How long we keep enquiries</h2>
        <p>For enquiries that do not become projects, we keep your details for up to six months after our last contact. Records linked to an agreed project, a legal requirement or an unresolved dispute may need to be kept longer. You can ask us about deletion at any time.</p>
        <p>Clinic website check details are kept for up to six months after our last contact. If you asked for website tips, we keep those details until you unsubscribe.</p>
        <p>Web3Forms records are set to expire after 90 days; automatic deletion may take a few more days. Enquiry emails are kept for up to six months after our last contact. A dashboard history limit is not a deletion period.</p>
        <h2>Browser storage</h2>
        <p>This website does not use advertising pixels or add analytics scripts. It may remember your theme choice on your device. A currency-preference cookie (lf_currency) lasts for 30 days. We use a country code supplied by our host to suggest a currency on your first visit. You can change it in the quote form. Other unsent form answers stay in the open page and are not saved by the website when you leave or refresh it. Hosting and security providers may use necessary technical storage.</p>
        <h2>Your privacy choices</h2>
        <p>You can ask to see or correct your personal information, request deletion where applicable, or object to its use. Email <a href="mailto:contact@lefondstudio.co.za">contact@lefondstudio.co.za</a>. We may ask for enough information to confirm that the request is yours.</p>
        <p>You can also contact South Africa’s Information Regulator at <a href="mailto:enquiries@inforegulator.org.za">enquiries@inforegulator.org.za</a> or use its <a href="https://inforegulator.org.za/complaints/" target="_blank" rel="noopener noreferrer">complaints process</a>.</p>
      </> : <>
        <h2>Using this website</h2>
        <p>You may browse our services and send genuine enquiries. Please do not misuse the forms, send spam, upload harmful content or try to disrupt the website.</p>
        <h2>Free website audits</h2>
        <p>Requesting an audit is free. We review the website address and concern you provide and reply by email. An audit is general feedback, not a full security test or a promise of particular results. Any design or development work is quoted separately.</p>
        <h2>Quotes and project work</h2>
        <p>Sending a request does not place an order, create a paid project or confirm a booking. We aim to reply within 24 hours. We confirm the work, price, timeline and responsibilities in writing before work begins.</p>
        <p>Payment, changes, revisions, ownership, cancellation and support are set out in your project agreement. Hosting, software and other third-party costs are confirmed in the quote where they apply. No payment is collected by the forms on this website.</p>
        <h2>Results and timelines</h2>
        <p>We design websites to make information and next steps clearer. We do not guarantee visitor numbers, enquiries, search rankings or sales. Delivery dates depend on the agreed work and the content or approvals needed from you.</p>
        <h2>Content and third-party services</h2>
        <p>Our website content and branding belong to Fond Labs PTY LTD or their respective owners. Please ask before reusing them. You keep ownership of material you send us, and allow us to review it for your request.</p>
        <p>Links to Web3Forms, Cal.com, WhatsApp and other services are provided for convenience. Their own terms and privacy policies apply when you use them. We cannot guarantee continuous access to third-party services.</p>
        <h2>Your rights and questions</h2>
        <p>These website terms do not remove rights you have under applicable law. South African law applies, subject to mandatory rights that may apply elsewhere. Contact <a href="mailto:contact@lefondstudio.co.za">contact@lefondstudio.co.za</a> with questions.</p>
      </>}
      <div className="actions"><Link href="/contact" className="button secondary">Contact Le Fond <Icon name="arrowUpRight" /></Link></div>
    </div></section>
  </>;
}
