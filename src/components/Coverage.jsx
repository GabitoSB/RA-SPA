import { site } from "../config";

const steps = [
  {
    title: "Escríbenos",
    text: "Por WhatsApp, con tu nombre y un teléfono de contacto.",
  },
  {
    title: "Cuéntanos la faena",
    text: "Material o servicio, volumen aproximado, sector y cómo está el acceso.",
  },
  {
    title: "Confirmamos",
    text: "Te respondemos disponibilidad y valor según el trabajo.",
  },
];

export default function Coverage() {
  return (
    <section className="section coverage" id="cobertura">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">03 — Zona</p>
          <h2>Trabajamos en {site.comuna}</h2>
          <p>
            La base está en {site.comuna}, {site.region}. Despachos y faenas en
            otras comunas se cotizan según distancia y volumen.
          </p>
        </div>
        <div className="stats">
          <article>
            <strong>8</strong>
            <span>tipos de áridos a la venta</span>
          </article>
          <article>
            <strong>14 m³</strong>
            <span>mínimo para retiro de escombro</span>
          </article>
          <article>
            <strong>RM</strong>
            <span>{site.comuna} y otras comunas a cotizar</span>
          </article>
        </div>
        <ol className="steps">
          {steps.map((step, index) => (
            <li key={step.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
