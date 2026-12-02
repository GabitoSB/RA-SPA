export function ServiceIcon({ id }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="icon">
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {id === "retroexcavadora" && (
          <>
            <path d="M7 36h26" />
            <rect x="11" y="26" width="14" height="8" rx="1.2" />
            <circle cx="15" cy="36" r="2.4" />
            <circle cx="25" cy="36" r="2.4" />
            <path d="M25 28h7l5-7" />
            <path d="M37 21l7-6" />
            <path d="M44 15l3 2.2-2.6 5.2-3.4-.6" />
          </>
        )}
        {id === "aridos" && (
          <>
            <path d="M8 34c1-7 6-11 11-8 1-5 8-8 13-3 4 0 7 4 6 9H10" />
            <circle cx="18" cy="30" r="1" fill="currentColor" stroke="none" />
            <circle cx="26" cy="28" r="1" fill="currentColor" stroke="none" />
            <circle cx="31" cy="32" r="1" fill="currentColor" stroke="none" />
          </>
        )}
        {id === "escombro" && (
          <>
            <path d="M6 32h22V20h-8l-3 5H6v7z" />
            <path d="M28 24h8l5 6v2H28" />
            <circle cx="14" cy="34" r="2.4" />
            <circle cx="35" cy="34" r="2.4" />
          </>
        )}
        {id === "nivelacion" && (
          <>
            <path d="M6 36h36" />
            <path d="M10 36l7-16h6L16 36" />
            <path d="M26 27h14" />
            <path d="M33 22v10" />
          </>
        )}
        {id === "limpieza" && (
          <>
            <path d="M7 36h34" />
            <path d="M16 36L27 16" />
            <path d="M24 16h14" />
            <path d="M26 16l-2 7h16l-2-7" />
          </>
        )}
        {id === "demolicion" && (
          <>
            <path d="M14 38V16h16v22" />
            <path d="M14 24h16M14 31h16M20 16v22" />
            <path d="M30 18l8 6" />
          </>
        )}
      </g>
    </svg>
  );
}

export function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="wa-icon">
      <path
        fill="currentColor"
        d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.39-1.4a10.1 10.1 0 0 0 4.65 1.12h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2zm5.78 14.1c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.12.11-1.81-.11-.41-.14-.95-.31-1.64-.61-2.88-1.25-4.76-4.15-4.9-4.34-.14-.19-1.16-1.54-1.16-2.94s.73-2.08 1-2.37c.24-.27.64-.39 1.02-.39h.37c.12 0 .28-.04.44.34.16.39.56 1.37.61 1.47.05.1.08.22.02.35-.06.14-.1.22-.19.34l-.28.33c-.09.1-.19.2-.08.39.1.19.46.76 1 1.23.68.61 1.26.8 1.46.9.19.08.3.07.41-.05.12-.12.49-.57.62-.77.13-.19.26-.16.44-.1.18.07 1.14.54 1.34.64.19.1.32.14.37.22.05.08.05.78-.19 1.46z"
      />
    </svg>
  );
}
