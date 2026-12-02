import { site } from "../config";
import { formatPhone, quoteMessage, whatsappDigits, whatsappHref } from "../whatsapp";

export default function Footer() {
  const year = new Date().getFullYear();
  const quote = whatsappHref(quoteMessage());
  const phone = formatPhone(whatsappDigits());

  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <strong>{site.legalName}</strong>
          <p>
            {site.tagline} en {site.comuna}, {site.region}.
          </p>
        </div>
        <nav aria-label="Pie de página">
          <a href="#servicios">Servicios</a>
          <a href="#aridos">Áridos</a>
          <a href="#galeria">Galería</a>
          <a href="#contacto">Contacto</a>
        </nav>
        <div>
          {quote ? (
            <a href={quote} target="_blank" rel="noopener noreferrer">
              WhatsApp {phone}
            </a>
          ) : (
            <p>WhatsApp por configurar</p>
          )}
          <p>
            {site.address ? `${site.address}, ` : ""}
            {site.comuna}
          </p>
        </div>
      </div>
      <div className="wrap legal">
        <p>
          © {year} {site.legalName}. Los trabajos y despachos se confirman por
          cotización.
        </p>
        <a href="#inicio">Volver arriba</a>
      </div>
    </footer>
  );
}
