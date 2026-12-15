import { site } from "@/lib/site";
import { StudioHome } from "@/components/sections/StudioHome";
export const metadata = {
  title: site.title,
  description: site.description,
  alternates: { canonical: "/" },
};
export default function Home() {
  return <StudioHome />;
}
