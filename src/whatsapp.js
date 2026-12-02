import { site } from "./config";

export function whatsappDigits() {
  let digits = String(site.whatsapp || "").replace(/\D/g, "");
  if (digits.length === 9 && digits.startsWith("9")) digits = `56${digits}`;
  return digits;
}

export function formatPhone(digits = whatsappDigits()) {
  if (digits.length === 11 && digits.startsWith("56")) {
    return `+56 ${digits.slice(2, 3)} ${digits.slice(3, 7)} ${digits.slice(7)}`;
  }
  return digits ? `+${digits}` : "";
}

export function quoteMessage(detail) {
  const intro = `Hola, quiero cotizar con ${site.legalName}.`;
  if (!detail) {
    return `${intro} ¿Me pueden orientar con disponibilidad y valores?`;
  }
  return `${intro}\n${detail}`;
}

export function whatsappHref(text = quoteMessage()) {
  const digits = whatsappDigits();
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function mapQuery() {
  const place = [site.address, site.comuna, site.region, site.country]
    .filter(Boolean)
    .join(", ");
  return place;
}
