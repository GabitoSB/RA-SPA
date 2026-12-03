import { useState } from "react";
import { media, prettyName } from "../media";

const items = [
  ...media.galeria.map((photo) => ({
    kind: "photo",
    src: photo.src,
    name: photo.name,
  })),
  ...media.videos.map((video) => ({
    kind: "video",
    src: video.src,
    name: video.name,
  })),
];

export default function Gallery() {
  const [index, setIndex] = useState(0);
  const total = items.length;
  const current = items[index];

  function go(next) {
    if (!total) return;
    setIndex((next + total) % total);
  }

  return (
    <section className="section gallery" id="galeria">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">04 — Galería</p>
          <h2>Faenas y materiales</h2>
          <p>Fotos y videos de cargas, terrenos y trabajos con máquina.</p>
        </div>

        {!current && (
          <div className="empty">
            <p>La galería se publica cuando estén las fotos y los videos.</p>
          </div>
        )}

        {current && (
          <div className="viewer">
            <div className="viewer-frame">
              {current.kind === "photo" ? (
                <img
                  key={current.src}
                  src={current.src}
                  alt={prettyName(current.name)}
                />
              ) : (
                <video
                  key={current.src}
                  controls
                  playsInline
                  preload="metadata"
                  src={current.src}
                />
              )}
            </div>
            <div className="viewer-bar">
              <button type="button" onClick={() => go(index - 1)}>
                Anterior
              </button>
              <p>
                <strong>{prettyName(current.name)}</strong>
                <span>
                  {index + 1} / {total}
                </span>
              </p>
              <button type="button" onClick={() => go(index + 1)}>
                Siguiente
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
