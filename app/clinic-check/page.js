import Link from "next/link";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbs, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Free 10-Point Clinic Website Check | Le Fond Studio", description: "Ten questions, about 15 minutes. See your clinic website the way a new patient does. Get the free checklist for private healthcare practices.", path: "/clinic-check" });
export default function ClinicCheckPage() {
  return <>
    <JsonLd data={breadcrumbs([{ name: "Clinic website check", path: "/clinic-check" }])} />
    <section className="inner-hero contact-hero"><div className="wrap"><h1>The 10-point clinic website&nbsp;check.</h1><p className="lede">Ten questions, about 15 minutes. See your website the way a new patient does.</p></div></section>
    <section className="sf-section" id="clinic-check"><div className="sf-container audit-form-container">
      <h2 className="sr-only">Get the clinic website check</h2>
      <EnquiryForm kind="clinic-check" />
      <p className="clinic-check-audit">Want me to check it for you? <Link href="/audit">Request a free audit.</Link></p>
    </div></section>
  </>;
}
