import { StudioHome } from "@/components/sections/StudioHome";
export const metadata = {
  title: "Le Fond Studio | Digital Experience & Conversion, South Africa",
  description:
    "We design digital experiences that help businesses attract the right customers, convert website visitors into qualified enquiries and improve the journey from discovery to purchase.",
  alternates: { canonical: "/" },
};
export default function Home() {
  return <StudioHome />;
}
