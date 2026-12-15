export const site = {
  name: "Le Fond Studio",
  url: "https://www.lefondstudio.co.za",
  title: "Le Fond Studio | Website Design & Digital Experiences",
  description: "Website design and digital experiences for South African businesses. Turn visitors into meaningful enquiries. Get a tailored quote from Le Fond Studio.",
  image: {
    url: "/opengraph-image.png",
    width: 1200,
    height: 630,
    alt: "Le Fond Studio — turn website visitors into qualified enquiries.",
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
