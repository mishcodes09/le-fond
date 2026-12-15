import { DM_Sans, DM_Mono } from "next/font/google";
import "./globals.css";
import "./studio.css";
import "./system-cards.css";
import { Navbar } from "@/components/layout/Navbar";
import { QuickContact } from "@/components/layout/QuickContact";
import { Footer } from "@/components/layout/Footer";
const sans = DM_Sans({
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
  metadataBase: new URL("https://www.lefondstudio.co.za"),
  title: "Le Fond Studio | Digital Experience & Conversion, South Africa",
  description:
    "Digital experience design, website development, conversion optimisation and customer journey systems for South African and international businesses.",
  openGraph: {
    siteName: "Le Fond",
    locale: "en_ZA",
    type: "website",
    title: "Le Fond Studio — Turn website visitors into qualified enquiries.",
    description:
      "Digital experiences that help businesses attract the right customers and improve the journey from discovery to purchase.",
  },
  twitter: {
    card: "summary",
    title: "Le Fond Studio — Turn website visitors into qualified enquiries.",
    description: "Customer-first experiences. Conversion-focused design. Connected business systems.",
  },
  robots: { index: false, follow: false },
  icons: { icon: "/images/logo.png" },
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Le Fond",
              url: "https://www.lefondstudio.co.za",
              logo: "https://www.lefondstudio.co.za/images/logo.png",
              areaServed: "South Africa",
            }),
          }}
        />
        <main id="main">{children}</main>
        <Footer />
        <QuickContact />
      </body>
    </html>
  );
}
