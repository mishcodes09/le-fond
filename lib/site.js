export const site = {
  name: "Le Fond Studio",
  url: "https://www.lefondstudio.co.za",
  location: "East London, Eastern Cape, South Africa",
  summary: "Le Fond Studio is a web design studio in East London, Eastern Cape, South Africa. It designs and builds websites for dental, orthodontic, orthotic and specialist practices.",
  title: "Website Design for Private Clinics | Le Fond Studio",
  description: "Web design, SEO and AI search for dental, orthodontic, orthotic and specialist practices in South Africa and abroad. Get the free clinic checklist.",
  image: {
    url: "/opengraph-image.png",
    width: 1200,
    height: 630,
    alt: "Le Fond Studio — websites that help patients find and choose your clinic.",
  },
};

// The founder's @id, shared by the structured data on every page.
export const founderId = `${site.url}/about#mihle-mncunzwa`;

// The trades pages keep the original share image.
export const tradesImage = { url: "/images/og-trades.png", width: 1200, height: 630, alt: "Le Fond Studio — make it easier for customers to choose you." };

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
