import { isPublicSite, site } from "@/lib/site";

export default function robots() {
  return {
    rules: { userAgent: "*", ...(isPublicSite ? { allow: "/" } : { disallow: "/" }) },
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
