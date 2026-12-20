import { site } from "./site";

export function pageMetadata({ title, description, path, image = site.image }) {
  const absoluteImage = typeof image === "string" ? { ...site.image, url: image } : image;
  return {
    title, description, alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: site.name, type: "website", locale: "en_ZA", images: [absoluteImage] },
    twitter: { card: "summary_large_image", title, description, images: [absoluteImage.url] },
  };
}

export function breadcrumbs(items) {
  return {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, index) => ({
      "@type": "ListItem", position: index + 1, name: item.name, item: `${site.url}${item.path}`,
    })),
  };
}

export function faqSchema(faqs) {
  return {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: faqs.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
  };
}
