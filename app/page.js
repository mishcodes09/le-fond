import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { StudioHome } from "@/components/sections/StudioHome";
export const metadata = pageMetadata({ title: site.title, description: site.description, path: "/" });
export default function Home() { return <StudioHome />; }
