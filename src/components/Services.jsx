import { services } from "../config";
import { media } from "../media";
import { quoteMessage, whatsappHref } from "../whatsapp";
import { ServiceIcon } from "./Icons";

export default function Services() {
  return (
    <section className="section" id="servicios">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">01 — Servicios</p>
          <h2>Faenas</h2>
          <p>
            Arriendo de retroexcavadora, venta de áridos y trabajos de terreno
            en San Bernardo.
          </p>
        </div>
        <div className="service-grid">
          {services.map((service, index) => {
            const image = media.servicios[service.id];
            const href = whatsappHref(
              quoteMessage(`Servicio: ${service.title}.`),
            );
            return (
              <article className="service-card" key={service.id}>
                <div className="service-visual">
                  {image ? (
                    <img src={image} alt="" />
                  ) : (
                    <ServiceIcon id={service.id} />
                  )}
                  {service.badge && <p className="badge">{service.badge}</p>}
                </div>
                <div className="service-body">
                  <span className="index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <a
                    className="card-link"
                    href={href || "#contacto"}
                    target={href ? "_blank" : undefined}
                    rel={href ? "noopener noreferrer" : undefined}
                  >
                    Cotizar este servicio
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
