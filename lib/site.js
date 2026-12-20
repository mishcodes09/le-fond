export const site = {
  name: "Le Fond Studio",
  url: "https://www.lefondstudio.co.za",
  title: "Le Fond Studio | Website Design & Digital Experiences",
  description: "We build websites and improve digital experiences for South African businesses. Make your site easier to use and help customers get in touch.",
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
