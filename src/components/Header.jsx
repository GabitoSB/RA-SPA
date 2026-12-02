import { useEffect, useState } from "react";
import { site } from "../config";
import { media } from "../media";
import { quoteMessage, whatsappHref } from "../whatsapp";
import { WhatsAppIcon } from "./Icons";

const links = [
  ["Servicios", "#servicios"],
  ["Áridos", "#aridos"],
  ["Galería", "#galeria"],
  ["Contacto", "#contacto"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const quote = whatsappHref(quoteMessage());

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 860px)");
    const onChange = () => {
      if (mediaQuery.matches) setOpen(false);
    };
    mediaQuery.addEventListener("change", onChange);
    return () => mediaQuery.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("nav-lock", open);
    return () => document.body.classList.remove("nav-lock");
  }, [open]);

  const solidLook = solid || open;

  return (
    <header className={`header${solidLook ? " is-solid" : ""}`}>
      <div className="hazard" aria-hidden="true" />
      <div className="wrap header-inner">
        <a className="brand" href="#inicio" onClick={() => setOpen(false)}>
          {media.logo ? (
            <img className="brand-logo" src={media.logo} alt="" />
          ) : (
            <span className="brand-mark">RA</span>
          )}
          <span className="brand-text">
            <strong>{site.name}</strong>
            <small>SpA · {site.comuna}</small>
          </span>
        </a>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Cerrar menú" : "Abrir menú"}</span>
          <span className="bars" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>

        <nav id="menu" className={`nav${open ? " is-open" : ""}`}>
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a
            className="btn btn-primary"
            href={quote || "#contacto"}
            target={quote ? "_blank" : undefined}
            rel={quote ? "noopener noreferrer" : undefined}
            onClick={() => setOpen(false)}
          >
            <WhatsAppIcon />
            Cotizar
          </a>
        </nav>
      </div>
      {open && (
        <button
          type="button"
          className="scrim"
          aria-label="Cerrar menú"
          onClick={() => setOpen(false)}
        />
      )}
    </header>
  );
}
