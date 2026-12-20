import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { socialMetadata } from "@/lib/site";

export const metadata = {
  title: "Free Website Audit | Le Fond Studio",
  description: "Find out what could work better on your website. Request a free website audit from Le Fond Studio.",
  alternates: { canonical: "/audit" },
  openGraph: { ...socialMetadata.openGraph, title: "Free Website Audit | Le Fond Studio", url: "/audit" },
};

export default function AuditPage() {
  return <>
    <section className="inner-hero contact-hero"><div className="wrap"><h1>What could your website do better?</h1><p className="lede">Get a free website audit. We’ll point out what’s confusing and where you could improve.</p></div></section>
    <section className="sf-section" id="audit"><div className="sf-container audit-form-container"><EnquiryForm kind="audit" /></div></section>
  </>;
}
