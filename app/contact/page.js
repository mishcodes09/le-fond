import { socialMetadata } from "@/lib/site";
import { ContactPage } from "@/components/sections/GrowthPages";
export const metadata = {
  title: "Get a Quote | Le Fond Studio",
  description:
    "Tell us about your project, budget and timeline for a tailored website or digital experience quote.",
  alternates: { canonical: "/contact" },
  openGraph: {
    ...socialMetadata.openGraph,
    title: "Get a Quote | Le Fond Studio",
    description: "Request a tailored quote for your website or digital customer experience.",
    url: "/contact",
  },
};
export default function Contact() {
  return <ContactPage />;
}
