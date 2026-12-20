import { ProjectCards } from "@/components/sections/ProjectCards";
import { ContactButton } from "@/components/ui/ContactButton";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbs, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Website Design Projects | Le Fond Studio", description: "Explore Le Fond Studio’s website design and development work, including Madolo Innovative Construction. See the structure, design and enquiry routes behind the project.", path: "/work" });
export default function WorkPage() {
  return <><JsonLd data={breadcrumbs([{ name: "Projects", path: "/work" }])} />
    <section className="inner-hero"><div className="wrap"><h1>Website projects. Real examples.</h1><p className="lede">A closer look at the websites we design and build.</p></div></section>
    <section className="sf-section"><div className="sf-container"><h2 className="sr-only">Selected website projects</h2><ProjectCards /></div></section>
    <section className="sf-section"><div className="sf-container"><div className="sf-callout"><h2>Have a website in mind?</h2><p>Tell us what your business needs.</p><div className="actions"><ContactButton channel="quote" /><ContactButton channel="audit" secondary /></div></div></div></section>
  </>;
}
