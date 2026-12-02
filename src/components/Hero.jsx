import { materials, site } from "../config";
import { media } from "../media";
import { quoteMessage, whatsappHref } from "../whatsapp";
import { WhatsAppIcon } from "./Icons";

const ficha = [
  ["Comuna", site.comuna],
  ["Áridos", `${materials.length} materiales`],
  ["Escombro", "Desde 14 m³"],
  ["Maquinaria", "Retroexcavadora"],
];

export default function Hero() {
  const quote = whatsappHref(quoteMessage());

  return (
    <section className="hero" id="inicio">
      {media.heroVideo ? (
        <video
          className="hero-media"
          autoPlay
          muted
          loop
          playsInline
          poster={media.heroImage || undefined}
          src={media.heroVideo}
        />
      ) : (
        media.heroImage && (
          <img className="hero-media" src={media.heroImage} alt="" />
        )
      )}
      <div className="hero-shade" />
      <p className="hero-watermark" aria-hidden="true">
        Áridos
      </p>
      <div className="wrap hero-grid">
        <div>
          <p className="kicker">
            {site.comuna} · {site.region}
          </p>
          <h1>{site.tagline}</h1>
          <p className="lede">
            Venta de gravilla, ripio, bolones, arena de planta, base
            estabilizada, maicillo, tierra vegetal e integral. También
            nivelación, limpieza, demolición y retiro de escombro desde 14 m³.
          </p>
          <div className="hero-actions">
            <a
              className="btn btn-primary"
              href={quote || "#contacto"}
              target={quote ? "_blank" : undefined}
              rel={quote ? "noopener noreferrer" : undefined}
            >
              <WhatsAppIcon />
              Cotizar por WhatsApp
            </a>
            <a className="btn btn-ghost" href="#aridos">
              Ver áridos
            </a>
          </div>
        </div>
        <aside className="ficha">
          <h2>Ficha</h2>
          <ul>
            {ficha.map(([label, value]) => (
              <li key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </li>
            ))}
          </ul>
        </aside>
      </div>
      <div className="wrap">
        <ul className="spec">
          {materials.map((material) => (
            <li key={material.id}>{material.title}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
