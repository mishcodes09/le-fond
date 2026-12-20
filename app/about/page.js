import { socialMetadata } from "@/lib/site";
import { AboutPage } from "@/components/sections/GrowthPages";
export const metadata = {
  title: "About Le Fond Studio | Digital Experiences",
  description:
    "We build websites and improve digital experiences around your customers. Learn how Le Fond plans, designs and builds your site.",
  alternates: { canonical: "/about" },
  openGraph: {
    ...socialMetadata.openGraph,
    title: "About Le Fond",
    description: "Website design and improvements built around your customers.",
    url: "/about",
  },
};
export default function About() {
  return <AboutPage />;
}
