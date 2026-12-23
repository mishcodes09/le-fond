import Link from "next/link";
import { JsonLd } from "@/components/ui/JsonLd";
import { ContactButton } from "@/components/ui/ContactButton";
import { breadcrumbs, pageMetadata } from "@/lib/seo";
import { founderId, site } from "@/lib/site";

const path = "/guides/hpcsa-website-wording";
const heading = "How to write your clinic website with HPCSA rules in mind.";
const hpcsaFile = name => `https://www.hpcsa.co.za/api/website?filename=${name}`;
const sources = {
  rules: hpcsaFile("1737019321843_ETHICAL_RULES_OF_CONDUCT_FOR_REGISTERED_HEALTH_PRACTITIONERS.pdf"),
  incentives: hpcsaFile("1749218591157_Booklet%2011%20Guidelines%20on%20over%20servicing%20perverse%20incentives%20and%20related%20matters_FINAL_March%202025.pdf"),
  social: hpcsaFile("1748517069796_Booklet%2016%20Guidelines%20on%20Social%20Media_March%202025%20FINAL.pdf"),
  ethics: "https://www.hpcsa.co.za/ethics",
};
export const metadata = pageMetadata({ title: "HPCSA Website Wording Guide for Clinics | Le Fond Studio", description: "How to write clinic website copy with HPCSA rules in mind. Plain notes on claims, reviews, photos, offers and credentials, with official sources.", path });

function Source({ href, children }) {
  return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
}
const rewrites = [
  ["“The best dentist in East London.”", "“Dr [Name] is a dentist in East London.”"],
  ["“Pain-free treatment, guaranteed.”", "“We’ll explain what to expect and answer your questions before we start.”"],
  ["“Book this week and get 20% off.”", "“Request an appointment. We’ll contact you to confirm a time.”"],
  ["“Ignoring this could cost you your teeth!”", "“If you’re worried about a symptom, ask a dentist to examine you.”"],
];

export default function HpcsaWordingGuide() {
  return <>
    <JsonLd data={breadcrumbs([{ name: "Website guides", path: "/guides" }, { name: "HPCSA website wording", path }])} />
    <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: heading, description: metadata.description, mainEntityOfPage: `${site.url}${path}`, dateModified: "2026-12-23", author: { "@type": "Person", "@id": founderId, name: "Mihle Mncunzwa", url: `${site.url}/about` }, publisher: { "@id": `${site.url}/#organisation` }, image: `${site.url}${site.image.url}` }} />
    <section className="inner-hero"><div className="wrap"><nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/guides">Website guides</Link><span aria-hidden="true">/</span><span aria-current="page">HPCSA website wording</span></nav><h1>{heading}</h1><p className="lede">Plain-language notes for South African practices on claims, reviews, photos, offers and credentials.</p></div></section>
    <section className="sf-section"><article className="sf-container article-body">
      <aside className="article-note" aria-labelledby="not-legal-advice"><h2 id="not-legal-advice">This is not legal advice.</h2><p>I’m a web designer, not a lawyer. Le Fond Studio is not connected to or approved by the Health Professions Council of South Africa (HPCSA). Use this guide to prepare, then check your wording with the HPCSA or a qualified adviser.</p></aside>
      <p>Written by <Link href="/about">Mihle “Mish” Mncunzwa</Link>. Sources last checked on 23 December 2026.</p>

      <h2>Which rules apply to your website?</h2>
      <p>If you are registered with the HPCSA, start with its <Source href={sources.rules}>Ethical Rules of Conduct (Booklet 2)</Source>. Rule 3 covers advertising. The rules have no separate section for websites, but their definitions of canvassing and touting include electronic communication. It is sensible to treat your website as covered.</p>
      <p>The <Source href={sources.social}>social media guidelines (Booklet 16, March 2025)</Source> add useful detail. They are written for social media, but the same care makes sense on a website.</p>
      <p>Some professions have extra rules, and some have a different council. If you practise outside South Africa, check with your own regulator.</p>

      <h2>1. You may advertise, within limits.</h2>
      <p>Rule 3(1) allows practitioners to advertise their services. The advertising must not be unprofessional, untruthful, deceptive or misleading. It must also not make people needlessly worried that they have a health condition.</p>
      <p>In practice, say what you do, who you see, where you are and how to make an appointment. Leave out scare tactics and countdowns.</p>

      <h2>2. Leave out “best” claims and guarantees.</h2>
      <p>Rule 3(2) says practitioners may not canvass or tout, or let anyone do it for them. That includes the person who writes your website.</p>
      <ul>
        <li><strong>Canvassing</strong> covers communication aimed at winning patients by drawing attention to your personal qualities, superior knowledge, quality of service, guarantees or best practice.</li>
        <li><strong>Touting</strong> covers drawing attention to offers, guarantees or material benefits that are not professional services, but are linked to them or meant to attract people to the practice.</li>
      </ul>
      <p>Words such as “best”, “leading”, “number one” and “guaranteed” are the first ones to look for. Replace them with facts a patient can check.</p>

      <h2>3. Be careful with offers and extras.</h2>
      <p>Paragraph 10.3 of Booklet 16 gives air-conditioned waiting rooms as an example of touting. <Source href={sources.incentives}>Booklet 11 (March 2025)</Source>, paragraph 3.15.5, says practitioners must not entice patients with discounted services in return for advertising.</p>
      <p>Practical details, such as parking or wheelchair access, help patients plan a visit. List them plainly with your directions rather than as a reason to choose you. If you are unsure about a detail or a price offer, ask the HPCSA first.</p>

      <h2>4. Think twice before using reviews.</h2>
      <p>Paragraph 10.4 of Booklet 16 uses patient reviews in its example of canvassing: posting a review that calls a practitioner the best in the country. Choosing someone else’s words does not remove your responsibility for publishing them.</p>
      <p>Psychologists have a specific rule. Annexure 12 of the Ethical Rules, rule 76(d), says they must not ask current clients, or others open to undue influence, for testimonials.</p>
      <p>The cautious choice is to leave reviews off your website until you have advice about your own case.</p>

      <h2>5. Get written consent for photos and stories.</h2>
      <p>Paragraph 6.5 of Booklet 16 asks for the patient’s written informed consent before you publish information about them, such as photos or case histories. This applies even if you think nobody could recognise the patient, unless there is an acceptable justification.</p>
      <p>For a child, paragraph 6.6 asks for written consent from a parent or guardian, and the child’s own agreement. Rule 13 of the Ethical Rules covers confidentiality more widely.</p>
      <p>Consent does not make a misleading photo acceptable. A before-and-after image can still suggest a result that other patients may not get.</p>

      <h2>6. Describe treatments fairly.</h2>
      <p>Section 9 of Booklet 16 asks for scientific, factual information that does not take advantage of what patients may not know. When you describe a specific treatment, cover its benefits, risks and possible complications. Make it clear that the patient needs a proper consultation.</p>
      <p>A registered practitioner should write or approve this information. Keep a record of who approved each page and when.</p>

      <h2>7. Show accurate&nbsp;credentials.</h2>
      <p>Paragraph 9.1 of Booklet 16 says practitioners must not mislead the public about their skills, experience, qualifications or professional status.</p>
      <p>Rule 4 lists what may appear on letterheads, account forms and electronic stationery. The list includes your name, profession, registered category, speciality, registered qualifications, registration number, contact details and hours. The rule does not say whether a website counts as stationery, but its list is a sound starting point for a team profile.</p>
      <p>Do not compare yourself with other practices. Rule 12 says practitioners must not cast doubt on the integrity, reputation or skill of other registered&nbsp;practitioners.</p>

      <h2>8. Check your practice name.</h2>
      <p>Rule 5 covers the names of private practices. A practice uses the name of its registered practitioner or practitioners. The name may not include “hospital”, “clinic” or “institute”, or suggest a link to one.</p>
      <p>Check this before you buy a domain name or design a logo. This guide uses “clinic” as an everyday word, not as a suggestion for your practice name.</p>

      <h2>Examples of calmer wording.</h2>
      <p>These examples are ours. The HPCSA has not reviewed or approved them.</p>
      <dl className="wording-examples">{rewrites.map(([before, after]) => <div key={before}><div><dt>Instead of</dt><dd>{before}</dd></div><div><dt>Consider</dt><dd>{after}</dd></div></div>)}</dl>

      <h2>Before you publish.</h2>
      <ul>
        <li>Can you prove every factual claim on the page?</li>
        <li>Have you removed “best” claims, guarantees and promotional offers?</li>
        <li>Do you have written consent for every patient photo and story?</li>
        <li>Do names, qualifications and registration details match the HPCSA register?</li>
        <li>Has a registered practitioner approved the treatment&nbsp;information?</li>
        <li>Have you asked for advice about anything you are unsure of?</li>
      </ul>

      <h2>Official sources.</h2>
      <ul>
        <li><Source href={sources.rules}>HPCSA Booklet 2: Ethical Rules of Conduct</Source>. Published as Government Notice R717 of 2006 and last amended in November 2023 in the version we checked. See rules 1, 3, 4, 5, 12 and 13, and Annexure 12.</li>
        <li><Source href={sources.incentives}>HPCSA Booklet 11: Over-servicing, perverse incentives and related matters</Source>, March 2025. See paragraph 3.15.5.</li>
        <li><Source href={sources.social}>HPCSA Booklet 16: Ethical Guidelines on Social Media</Source>, March 2025. See sections 6, 9 and 10.</li>
        <li><Source href={sources.ethics}>HPCSA ethics page</Source>, where the council lists its current booklets.</li>
      </ul>
      <p>Rules change. Check the HPCSA’s ethics page for the latest version before you rely on this guide.</p>
      <div className="actions"><ContactButton channel="clinicCheck" /><ContactButton channel="quote" secondary /></div>
    </article></section>
  </>;
}
