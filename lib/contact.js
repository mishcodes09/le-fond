// Verified contact destinations supplied by Le Fond.
export const contact = {
  bookingUrl: "https://cal.com/mihle-mncunzwa-yfxyph/15min",
  whatsappUrl: "https://wa.me/27672581883",
  email: "contact@lefondstudio.co.za",
  auditUrl: "/audit",
};

// Web3Forms submission keys are intentionally public, not account credentials.
// Keep a default so GitHub deployments work; environment values can override it.
export const web3forms = {
  accessKey: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "17c07a75-633e-4b68-a9ef-ae038131a083",
  auditAccessKey: process.env.NEXT_PUBLIC_WEB3FORMS_AUDIT_ACCESS_KEY || "",
};
