import { useState } from "react";
import { materials, services, site } from "../config";
import {
  formatPhone,
  mapQuery,
  quoteMessage,
  whatsappDigits,
  whatsappHref,
} from "../whatsapp";
import { WhatsAppIcon } from "./Icons";

export default function Contact() {
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [servicio, setServicio] = useState("");
  const [material, setMaterial] = useState("No aplica");
  const [sector, setSector] = useState("");
  const [detalle, setDetalle] = useState("");
  const [error, setError] = useState("");

  const digits = whatsappDigits();
  const phone = formatPhone(digits);
  const direct = whatsappHref(quoteMessage());
  const map = `https://maps.google.com/maps?q=${encodeURIComponent(mapQuery())}&z=13&output=embed`;

  function onSubmit(event) {
    event.preventDefault();
    const href = whatsappHref(
      quoteMessage(
        [
          `Nombre: ${nombre.trim()}`,
          `Servicio: ${servicio}`,
          material !== "No aplica" ? `Árido: ${material}` : null,
          sector.trim() ? `Sector: ${sector.trim()}` : null,
          telefono.trim() ? `Teléfono: ${telefono.trim()}` : null,
          detalle.trim() ? detalle.trim() : null,
        ]
          .filter(Boolean)
          .join("\n"),
      ),
    );

    if (!href) {
      setError(
        "Falta el WhatsApp. Agrégalo en src/config.js antes de publicar.",
      );
      return;
    }

    setError("");
    window.location.href = href;
  }

  return (
    <section className="section contact" id="contacto">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">05 — Contacto</p>
          <h2>Pide tu cotización</h2>
          <p>
            Escríbenos por WhatsApp. Con el volumen y el sector alcanzamos a
            orientarte.
          </p>
        </div>

        <div className="contact-grid">
          <aside className="info-card">
            <p className="eyebrow">Retroaridos SpA</p>
            <h3>
              {site.comuna}
              <br />
              {site.region}
            </h3>
            {site.address && <p>{site.address}</p>}
            <ul>
              <li>
                <span>WhatsApp</span>
                {phone ? (
                  <a href={direct} target="_blank" rel="noopener noreferrer">
                    {phone}
                  </a>
                ) : (
                  <strong>Por configurar</strong>
                )}
              </li>
              {site.email && (
                <li>
                  <span>Correo</span>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </li>
              )}
              <li>
                <span>Horario</span>
                <strong>{site.hours}</strong>
              </li>
              <li>
                <span>Escombro</span>
                <strong>Desde 14 m³</strong>
              </li>
            </ul>
            {direct && (
              <a
                className="btn btn-whatsapp"
                href={direct}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon />
                Abrir WhatsApp
              </a>
            )}
          </aside>

          <form className="quote-form" onSubmit={onSubmit}>
            <div className="form-row">
              <label>
                Nombre
                <input
                  name="nombre"
                  autoComplete="name"
                  required
                  minLength={2}
                  value={nombre}
                  onChange={(event) => setNombre(event.target.value)}
                />
              </label>
              <label>
                Teléfono
                <input
                  name="telefono"
                  autoComplete="tel"
                  inputMode="tel"
                  required
                  value={telefono}
                  onChange={(event) => setTelefono(event.target.value)}
                />
              </label>
            </div>
            <label>
              Qué necesitas
              <select
                name="servicio"
                required
                value={servicio}
                onChange={(event) => setServicio(event.target.value)}
              >
                <option value="">Selecciona un servicio</option>
                {services.map((service) => (
                  <option key={service.id}>{service.title}</option>
                ))}
                <option>Otro</option>
              </select>
            </label>
            <label>
              Árido, si corresponde
              <select
                name="material"
                value={material}
                onChange={(event) => setMaterial(event.target.value)}
              >
                <option>No aplica</option>
                {materials.map((item) => (
                  <option key={item.id}>{item.title}</option>
                ))}
              </select>
            </label>
            <label>
              Comuna o sector de la faena
              <input
                name="sector"
                placeholder="Ej: San Bernardo"
                value={sector}
                onChange={(event) => setSector(event.target.value)}
              />
            </label>
            <label>
              Detalle
              <textarea
                name="detalle"
                placeholder="Volumen aproximado, acceso del camión o de la máquina, y para cuándo lo necesitas."
                value={detalle}
                onChange={(event) => setDetalle(event.target.value)}
              />
            </label>
            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}
            <button className="btn btn-primary" type="submit">
              <WhatsAppIcon />
              Enviar por WhatsApp
            </button>
          </form>
        </div>

        <iframe
          className="map"
          title={`Mapa de ${site.comuna}`}
          src={map}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}
