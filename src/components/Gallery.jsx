import { useEffect, useRef, useState } from "react";
import { media, prettyName } from "../media";

export default function Gallery() {
  const dialogRef = useRef(null);
  const [active, setActive] = useState(null);
  const hasPhotos = media.galeria.length > 0;
  const hasVideos = media.videos.length > 0;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (active && !dialog.open) dialog.showModal();
    if (!active && dialog.open) dialog.close();
  }, [active]);

  return (
    <section className="section gallery" id="galeria">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">04 — Galería</p>
          <h2>Faenas y materiales</h2>
          <p>Fotos y videos de cargas, terrenos y trabajos con máquina.</p>
        </div>

        {!hasPhotos && !hasVideos && (
          <div className="empty">
            <p>La galería se publica cuando estén las fotos y los videos.</p>
          </div>
        )}

        {hasPhotos && (
          <div className="photo-grid">
            {media.galeria.map((photo) => (
              <button
                type="button"
                className="shot"
                key={photo.src}
                onClick={() => setActive(photo)}
              >
                <img src={photo.src} alt={prettyName(photo.name)} />
                <span>{prettyName(photo.name)}</span>
              </button>
            ))}
          </div>
        )}

        {hasVideos && (
          <div className="video-grid">
            {media.videos.map((video) => (
              <figure key={video.src}>
                <video controls playsInline preload="metadata" src={video.src} />
                <figcaption>{prettyName(video.name)}</figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>

      <dialog
        className="lightbox"
        ref={dialogRef}
        onClose={() => setActive(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        {active && (
          <figure>
            <img src={active.src} alt={prettyName(active.name)} />
            <figcaption>
              <span>{prettyName(active.name)}</span>
              <button type="button" onClick={() => dialogRef.current?.close()}>
                Cerrar
              </button>
            </figcaption>
          </figure>
        )}
      </dialog>
    </section>
  );
}
