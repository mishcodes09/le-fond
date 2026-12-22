import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/sections/GrowthPages";
export const metadata = {
  robots: { index: false, follow: true },
  ...pageMetadata({ title: "Privacy Policy | Le Fond Studio", description: "How Le Fond Studio handles website enquiries, currency preferences and personal information. Learn about providers, retention and your privacy choices.", path: "/privacy" }),
};
export default function Privacy() {
  return <LegalPage type="privacy" />;
}
