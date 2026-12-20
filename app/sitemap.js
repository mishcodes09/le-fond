import { site } from "@/lib/site";

export default function sitemap() {
  return ["", "/about", "/contact", "/audit"].map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly",
    priority: path ? 0.7 : 1,
  }));
}
