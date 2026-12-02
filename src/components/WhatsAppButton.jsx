import { quoteMessage, whatsappHref } from "../whatsapp";
import { WhatsAppIcon } from "./Icons";

export default function WhatsAppButton() {
  const href = whatsappHref(quoteMessage());
  if (!href) return null;

  return (
    <a
      className="wa-float"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      <WhatsAppIcon />
      <span>WhatsApp</span>
    </a>
  );
}
