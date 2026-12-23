import Link from "next/link";
import { ContactButton } from "@/components/ui/ContactButton";
import { site } from "@/lib/site";
import { servicePages } from "@/lib/service-pages";
export function Footer() {
  return <footer className="footer"><div className="wrap">
    <div className="footer-connect">Let’s<br /><span>connect.</span></div>
    <div className="footer-grid">
      <div><Link href="/" aria-label="LE FOND STUDIO home"><span className="footer-brand-name">LE FOND STUDIO</span></Link><p>Better digital experiences.</p><p>Websites for dental, orthodontic, orthotic and specialist practices.</p><p>{site.location}</p><p>Working internationally</p></div>
      <nav aria-label="Website services footer"><h3>Website services</h3>{servicePages.map(page => <Link key={page.slug} href={`/${page.slug}`}>{page.label}</Link>)}</nav>
      <nav aria-label="Company footer"><h3>Le Fond</h3>{[["Our Projects", "/work"], ["How We Work", "/#how-it-works"], ["Website Guides", "/guides"], ["Pricing Guide", "/pricing"], ["About", "/about"], ["Contact", "/contact"]].map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</nav>
      <nav aria-label="Contact footer"><h3>Start a conversation</h3><ContactButton plain channel="clinicCheck" label="Free clinic checklist" /><ContactButton plain channel="audit" /><ContactButton plain channel="quote" /><ContactButton plain label="Book a Discovery Call" /><ContactButton plain channel="whatsapp" label="WhatsApp" /><ContactButton plain channel="email" label="contact@lefondstudio.co.za" /></nav>
    </div>
    <div className="footer-bottom"><span>© 2026 Le Fond. Le Fond is a trademark of Fond Labs.</span><div className="flex gap-5"><Link href="/privacy">Privacy Policy</Link><Link href="/terms">Terms</Link></div></div>
  </div></footer>;
}
