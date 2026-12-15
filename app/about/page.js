import { socialMetadata } from "@/lib/site";
import { AboutPage } from "@/components/sections/GrowthPages";
export const metadata = {
  title: "About Le Fond Studio | Digital Experiences",
  description:
    "Our considered approach to website design, conversion optimisation and connected customer experiences.",
  alternates: { canonical: "/about" },
  openGraph: {
    ...socialMetadata.openGraph,
    title: "About Le Fond",
    description: "Thoughtful digital experiences designed around your customers.",
    url: "/about",
  },
};
export default function About() {
  return <AboutPage />;
}
