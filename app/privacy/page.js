import { LegalPage } from "@/components/sections/GrowthPages";
export const metadata = {
  robots: { index: false, follow: true },
  title: "Privacy Policy | Le Fond Preview",
  alternates: { canonical: "/privacy" },
};
export default function Privacy() {
  return <LegalPage type="privacy" />;
}
