import { materials } from "../config";
import { media } from "../media";
import { quoteMessage, whatsappHref } from "../whatsapp";

export default function Materials() {
  return (
    <section className="section materials" id="aridos">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">02 — Áridos</p>
          <h2>Materiales a la venta</h2>
          <p>
            Se vende por metro cúbico. El despacho se cotiza aparte, según
            volumen y distancia.
          </p>
        </div>
        <div className="material-grid">
          {materials.map((material) => {
            const image = media.materiales[material.id];
            const href = whatsappHref(
              quoteMessage(`Árido: ${material.title}.`),
            );
            return (
              <article className="material-card" key={material.id}>
                <div
                  className="swatch"
                  style={{ "--swatch": material.swatch }}
                >
                  {image && <img src={image} alt="" />}
                  <span className="unit">m³</span>
                </div>
                <div className="material-body">
                  <h3>{material.title}</h3>
                  <p>{material.text}</p>
                  <a
                    className="card-link"
                    href={href || "#contacto"}
                    target={href ? "_blank" : undefined}
                    rel={href ? "noopener noreferrer" : undefined}
                  >
                    Cotizar {material.title.toLowerCase()}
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
