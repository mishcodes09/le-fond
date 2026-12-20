import { pageMetadata, breadcrumbs } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";
import { ContactPage } from "@/components/sections/GrowthPages";
export const metadata = pageMetadata({ title: "Get a Website Design or Redesign Quote | Le Fond Studio", description: "Tell us about your website project, budget and timing. Request a website design or redesign quote in ZAR, USD, GBP or EUR. We reply within 24 hours.", path: "/contact" });
export default function Contact() { return <><JsonLd data={breadcrumbs([{ name: "Contact", path: "/contact" }])} /><ContactPage /></>; }
