import Image from "next/image";
import Link from "next/link";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbs, pageMetadata } from "@/lib/seo";

const sampleQuestions = [
  "Can a patient book or enquire in three taps or fewer?",
  "Do those pages answer what patients ask your front desk?",
  "Does ChatGPT describe your practice correctly?",
];
export const metadata = pageMetadata({ title: "Free 10-Point Clinic Website Check | Le Fond Studio", description: "Ten questions, about 15 minutes. See your clinic website the way a new patient does. Get the free checklist for private healthcare practices.", path: "/clinic-check" });
export default function ClinicCheckPage() {
  return <>
    <JsonLd data={breadcrumbs([{ name: "Clinic website check", path: "/clinic-check" }])} />
    <section className="inner-hero contact-hero"><div className="wrap"><h1>The 10-point clinic website&nbsp;check.</h1><p className="lede">Ten questions, about 15 minutes. See your website the way a new patient does.</p></div></section>
    <section className="sf-section" id="clinic-check"><div className="sf-container clinic-check-layout">
      <div>
      <h2 className="sr-only">Get the clinic website check</h2>
      <EnquiryForm kind="clinic-check" />
      <p className="clinic-check-audit">Want me to check it for you? <Link href="/audit">Request a free audit.</Link></p>
      </div>
      <aside className="clinic-check-preview" aria-labelledby="checklist-preview">
        <Image src="/images/clinic-website-check-preview.png" alt="Page one of the 10-point clinic website check: ten yes-or-no questions with tick boxes, grouped under First impression, Useful answers, Trust and Getting found, with a guide to what your ticks mean." width={1000} height={1415} sizes="(max-width: 900px) 90vw, 460px" />
        <h2 id="checklist-preview">Three of the ten questions.</h2>
        <ul className="service-checklist">{sampleQuestions.map(question => <li key={question}>{question}</li>)}</ul>
      </aside>
    </div></section>
  </>;
}
