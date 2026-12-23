import { pageMetadata } from "@/lib/seo";
import { AboutPage } from "@/components/sections/GrowthPages";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbs } from "@/lib/seo";
import { founderId, site } from "@/lib/site";
export const metadata = pageMetadata({ title: "About Mish & Le Fond Studio | Clinic Website Design", description: "Meet Mihle “Mish” Mncunzwa, the designer and developer behind Le Fond Studio. Websites for private practices in South Africa and abroad.", path: "/about" });
export default function About() {
  return <><JsonLd data={breadcrumbs([{ name: "About Le Fond", path: "/about" }])} /><JsonLd data={{ "@context": "https://schema.org", "@type": "ProfilePage", url: `${site.url}/about`, mainEntity: { "@id": founderId } }} /><AboutPage /></>;
}
