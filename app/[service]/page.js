import { notFound } from "next/navigation";
import { ServicePage } from "@/components/sections/ServicePage";
import { servicePages, getService } from "@/lib/service-pages";
import { pageMetadata } from "@/lib/seo";
import { isTradesPath } from "@/lib/contact";
import { tradesImage } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() { return servicePages.map(page => ({ service: page.slug })); }
export function generateMetadata({ params }) {
  const page = getService(params.service);
  if (!page) notFound();
  return pageMetadata({ title: page.title, description: page.description, path: `/${page.slug}`, ...(isTradesPath(`/${page.slug}`) ? { image: tradesImage } : {}) });
}
export default function WebsiteService({ params }) {
  const page = getService(params.service);
  if (!page) notFound();
  return <ServicePage page={page} />;
}
