import { isPublicSite, site, socialMetadata } from "@/lib/site";
import { Inter, DM_Mono } from "next/font/google";
import "./globals.css";
import "./studio.css";
import "./system-cards.css";
import "./studio-refresh.css";
import { JsonLd } from "@/components/ui/JsonLd";
import { Navbar } from "@/components/layout/Navbar";
import { QuickContact } from "@/components/layout/QuickContact";
import { Footer } from "@/components/layout/Footer";
const sans = Inter({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});
const mono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});
export const metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  ...socialMetadata,
  robots: { index: isPublicSite, follow: true },
  icons: { icon: { url: "/images/logo.png", type: "image/png", sizes: "190x190" } },
};
const initTheme =
  "try{var t=localStorage.getItem('lefond-studio-theme');document.documentElement.dataset.theme=(t==='light'||t==='dark')?t:'light'}catch(e){}";
export default function RootLayout({ children }) {
  return (
    <html
      lang="en-ZA"
      data-theme="light"
      suppressHydrationWarning
      className={`${sans.variable} ${mono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: initTheme }} />
      </head>
      <body>
        <a className="sr-only skip-link" href="#main">
          Skip to content
        </a>
        <Navbar />
        <JsonLd data={{
          "@context": "https://schema.org", "@graph": [
            { "@type": "Organization", "@id": `${site.url}/#organisation`, name: site.name, legalName: "Fond Labs PTY LTD", url: site.url, logo: `${site.url}/images/logo.png`, email: "contact@lefondstudio.co.za", location: { "@type": "Place", name: "East London, South Africa" }, founder: { "@type": "Person", name: "Mihle Mncunzwa", url: `${site.url}/about` }, areaServed: ["South Africa", "United Kingdom", "United States", "Europe"] },
            { "@type": "WebSite", "@id": `${site.url}/#website`, name: site.name, url: site.url, publisher: { "@id": `${site.url}/#organisation` }, inLanguage: "en" },
          ],
        }} />
        <main id="main">{children}</main>
        <Footer />
        <QuickContact />
      </body>
    </html>
  );
}
