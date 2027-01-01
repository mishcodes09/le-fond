import { Icon } from "@/components/ui/Icon";
import { contact } from "@/lib/contact";
export function ContactButton({
  channel = "booking",
  label,
  secondary = false,
  plain = false,
}) {
  const names = {
    booking: "Book a Discovery Call",
    whatsapp: "WhatsApp",
    email: "Email",
    quote: "Get a Quote on\u00a0WhatsApp",
    audit: "Get a Free Website Audit",
    clinicCheck: "Get the free clinic\u00a0checklist",
  };
  const destinations = {
    booking: contact.bookingUrl,
    whatsapp: contact.whatsappUrl,
    email: `mailto:${contact.email}`,
    quote: contact.quoteUrl,
    audit: contact.auditUrl,
    clinicCheck: contact.clinicCheckUrl,
  };
  return (
    <a
      href={destinations[channel] || contact.bookingUrl}
      className={plain ? "" : `button${secondary ? " secondary" : ""}`}
    >
      {label || names[channel] || names.booking}
      {!plain && <Icon name="arrowUpRight" />}
    </a>
  );
}
