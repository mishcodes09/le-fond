import { site } from "@/lib/site";
import { servicePages } from "@/lib/service-pages";
import { projects } from "@/lib/projects";
export default function sitemap() {
  const paths = ["", "/about", "/contact", "/audit", "/clinic-check", "/work", "/pricing", "/guides", "/guides/hpcsa-website-wording", "/guides/why-your-website-is-not-getting-enquiries", "/guides/how-much-does-a-website-redesign-cost", ...servicePages.map(page => `/${page.slug}`), ...projects.map(project => `/work/${project.slug}`)];
  return paths.map(path => ({ url: `${site.url}${path}`, changeFrequency: "monthly", priority: path ? 0.7 : 1 }));
}
