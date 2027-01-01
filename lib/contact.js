// Verified contact destinations supplied by Le Fond.
export const contact = {
  bookingUrl: "https://cal.com/mihle-mncunzwa-yfxyph/15min",
  whatsappUrl: "https://wa.me/27672581883",
  // Quote buttons open WhatsApp with the first message already written.
  quoteUrl: `https://wa.me/27672581883?text=${encodeURIComponent("Hi Mish, I’d like a quote for a website.")}`,
  email: "contact@lefondstudio.co.za",
  auditUrl: "/audit",
  clinicCheckUrl: "/clinic-check",
};

// Trades pages use their own share image.
const tradesPaths = ["/website-design-for-tradesmen", "/contractor-website-design", "/work/madolo-innovative-construction"];
export function isTradesPath(path) { return tradesPaths.includes(path); }

// Clinic pages offer the clinic checklist first. Everywhere else leads with the website audit.
const clinicPaths = ["/clinic-check", "/dental-website-design", "/orthodontist-website-design", "/orthotics-website-design", "/medical-practice-website-design", "/work/dr-hansa-orthodontics-concept", "/work/dr-ra-reid-orthodontics-concept"];
export function isClinicPath(path) { return clinicPaths.includes(path); }

// Web3Forms submission keys are intentionally public, not account credentials.
// Keep a default so GitHub deployments work; environment values can override it.
export const web3forms = {
  accessKey: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "17c07a75-633e-4b68-a9ef-ae038131a083",
  auditAccessKey: process.env.NEXT_PUBLIC_WEB3FORMS_AUDIT_ACCESS_KEY || "",
  newsletterAccessKey: process.env.NEXT_PUBLIC_WEB3FORMS_NEWSLETTER_ACCESS_KEY || "",
};
