import { LegalPage } from "@/components/sections/GrowthPages";
export const metadata = {
  robots: { index: false, follow: true },
  title: "Terms | Le Fond Preview",
  alternates: { canonical: "/terms" },
};
export default function Terms() {
  return <LegalPage type="terms" />;
}
