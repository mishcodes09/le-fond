import { socialMetadata } from "@/lib/site";
import { ContactPage } from "@/components/sections/GrowthPages";
export const metadata = {
  title: "Get a Quote | Le Fond Studio",
  description:
    "Tell us what you need, your budget and your timeline. Get a quote for a new website or improvements to your current site.",
  alternates: { canonical: "/contact" },
  openGraph: {
    ...socialMetadata.openGraph,
    title: "Get a Quote | Le Fond Studio",
    description: "Get a quote for a new website or improvements to your current site.",
    url: "/contact",
  },
};
export default function Contact() {
  return <ContactPage />;
}
