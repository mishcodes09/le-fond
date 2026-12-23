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
    quote: "Get a Quote",
    audit: "Get a Free Website Audit",
    clinicCheck: "Get a free clinic website\u00a0check",
  };
  const destinations = {
    booking: contact.bookingUrl,
    whatsapp: contact.whatsappUrl,
    email: `mailto:${contact.email}`,
    quote: "/#quote",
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
