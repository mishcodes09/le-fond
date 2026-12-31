import { pageMetadata } from "@/lib/seo";
import { AboutPage } from "@/components/sections/GrowthPages";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbs } from "@/lib/seo";
import { site } from "@/lib/site";
export const metadata = pageMetadata({ title: "About Mish & Le Fond Studio | Website Design", description: "Meet Mihle “Mish” Mncunzwa, the designer and developer behind Le Fond Studio. Websites for clinics, trades and local service businesses in South Africa and abroad.", path: "/about" });
export default function About() {
  return <><JsonLd data={breadcrumbs([{ name: "About Le Fond", path: "/about" }])} /><JsonLd data={{ "@context": "https://schema.org", "@type": "ProfilePage", mainEntity: { "@type": "Person", name: "Mihle Mncunzwa", alternateName: "Mish", image: `${site.url}/images/mihle-mncunzwa.jpeg`, jobTitle: "Website designer and developer", worksFor: { "@id": `${site.url}/#organisation` }, url: `${site.url}/about` } }} /><AboutPage /></>;
}
