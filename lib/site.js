export const site = {
  name: "Le Fond Studio",
  url: "https://www.lefondstudio.co.za",
  title: "Web Design for Medical Practices and Trades | Le Fond Studio",
  description: "Web design for medical practices and trades. Based in East London, serving South Africa and international clients. Request your free website audit.",
  image: {
    url: "/opengraph-image.png",
    width: 1200,
    height: 630,
    alt: "Le Fond Studio — make it easier for customers to choose you.",
  },
};

// Keep previews out of search; the production deployment is public.
export const isPublicSite = process.env.VERCEL_ENV
  ? process.env.VERCEL_ENV === "production"
  : process.env.NODE_ENV === "production";

export const socialMetadata = {
  openGraph: {
    siteName: site.name,
    locale: "en_ZA",
    type: "website",
    title: site.title,
    description: site.description,
    url: site.url,
    images: [site.image],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: [site.image.url],
  },
};
